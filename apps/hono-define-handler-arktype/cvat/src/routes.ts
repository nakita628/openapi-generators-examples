import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AboutSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
  ),
  version: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  logo_url: 'string',
  subtitle: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
})

export type About = typeof AboutSchema.infer

export const AcceptInvitationReadSchema = type({ organization_slug: 'string' })

export type AcceptInvitationRead = typeof AcceptInvitationReadSchema.infer

export const BasicUserSchema = type({
  'url?': 'string.url',
  'id?': 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
})

export type BasicUser = typeof BasicUserSchema.infer

export const AccessTokenReadSchema = type({
  'id?': 'number.integer',
  'name?': type('string').describe('A free-form name for the token.'),
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiry_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Once the token expires, clients cannot use it anymore.'),
  'last_used_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The last use date of the token. This field is NOT updated after each\nuser request. The minimum expected resolution should be 1 day.\n',
    ),
  'read_only?': 'boolean',
  'owner?': BasicUserSchema,
  'value?': type('string').describe(
    'The raw value of the token. Must be saved by the user, returned only once',
  ),
})

export type AccessTokenRead = typeof AccessTokenReadSchema.infer

export const AccessTokenWriteRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe("A free-form name for the token. Doesn't have to be unique"),
  'expiry_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
    ),
  'read_only?': 'boolean',
})

export type AccessTokenWriteRequest = typeof AccessTokenWriteRequestSchema.infer

export const AggregationEnumSchema = type("'micro' | 'mean' | 'label'").describe(
  '* `micro` - micro\n* `mean` - mean\n* `label` - label',
)

export type AggregationEnum = typeof AggregationEnumSchema.infer

export const AllWebhookTypeSchema = type("'organization' | 'project' | 'server' | 'all'").describe(
  '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER\n* `all` - ALL',
)

export type AllWebhookType = typeof AllWebhookTypeSchema.infer

export const AnnotationConflictTypeSchema = type(
  "'missing_annotation' | 'extra_annotation' | 'mismatching_label' | 'mismatching_direction' | 'mismatching_attributes' | 'mismatching_groups' | 'covered_annotation'",
).describe(
  '* `missing_annotation` - MISSING_ANNOTATION\n* `extra_annotation` - EXTRA_ANNOTATION\n* `mismatching_label` - MISMATCHING_LABEL\n* `mismatching_direction` - MISMATCHING_DIRECTION\n* `mismatching_attributes` - MISMATCHING_ATTRIBUTES\n* `mismatching_groups` - MISMATCHING_GROUPS\n* `covered_annotation` - COVERED_ANNOTATION',
)

export type AnnotationConflictType = typeof AnnotationConflictTypeSchema.infer

export const AnnotationConflictAnnotationTypeSchema = type("'tag' | 'shape' | 'track'").describe(
  '* `tag` - TAG\n* `shape` - SHAPE\n* `track` - TRACK',
)

export type AnnotationConflictAnnotationType = typeof AnnotationConflictAnnotationTypeSchema.infer

export const ShapeTypeSchema = type(
  "'rectangle' | 'polygon' | 'polyline' | 'points' | 'ellipse' | 'cuboid' | 'mask' | 'skeleton'",
).describe(
  '* `rectangle` - RECTANGLE\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `points` - POINTS\n* `ellipse` - ELLIPSE\n* `cuboid` - CUBOID\n* `mask` - MASK\n* `skeleton` - SKELETON',
)

export type ShapeType = typeof ShapeTypeSchema.infer

export const NullEnumSchema = type('null')

export type NullEnum = typeof NullEnumSchema.infer

export const AnnotationIdSchema = type({
  'obj_id?': 'number.integer',
  'job_id?': 'number.integer',
  'type?': AnnotationConflictAnnotationTypeSchema,
  'shape_type?': type(type(ShapeTypeSchema).or(NullEnumSchema)).or('null'),
})

export type AnnotationId = typeof AnnotationIdSchema.infer

export const AnnotationConflictSeveritySchema = type("'error'").describe('* `error` - ERROR')

export type AnnotationConflictSeverity = typeof AnnotationConflictSeveritySchema.infer

export const AnnotationConflictRequirementSchema = type({
  'id?': 'number.integer',
  'name?': 'string',
})

export type AnnotationConflictRequirement = typeof AnnotationConflictRequirementSchema.infer

export const AnnotationConflictSchema = type({
  'id?': 'number.integer',
  'frame?': 'number.integer',
  'type?': AnnotationConflictTypeSchema,
  annotation_ids: type(AnnotationIdSchema).array(),
  'report_id?': 'number.integer',
  'severity?': AnnotationConflictSeveritySchema,
  'attribute_names?': 'string[]',
  'requirements?': type(AnnotationConflictRequirementSchema).array(),
})

export type AnnotationConflict = typeof AnnotationConflictSchema.infer

export const AnnotationFileRequestSchema = type({ annotation_file: 'File' })

export type AnnotationFileRequest = typeof AnnotationFileRequestSchema.infer

export const AnnotationGuideReadSchema = type({
  'id?': 'number.integer',
  'task_id?': 'number.integer | null',
  'project_id?': 'number.integer | null',
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'markdown?': 'string',
})

export type AnnotationGuideRead = typeof AnnotationGuideReadSchema.infer

export const AnnotationGuideWriteRequestSchema = type({
  'task_id?': 'number.integer | null',
  'project_id?': 'number.integer | null',
  'markdown?': 'string',
})

export type AnnotationGuideWriteRequest = typeof AnnotationGuideWriteRequestSchema.infer

export const AnnotationTypeEnumSchema = type(
  "'tag' | 'rectangle' | 'skeleton' | 'skeleton_keypoint' | 'points' | 'polyline' | 'mask' | 'polygon' | 'ellipse'",
).describe(
  '* `tag` - Tag\n* `rectangle` - Rectangle\n* `skeleton` - Skeleton\n* `skeleton_keypoint` - Skeleton Keypoint\n* `points` - Points\n* `polyline` - Polyline\n* `mask` - Mask\n* `polygon` - Polygon\n* `ellipse` - Ellipse',
)

export type AnnotationTypeEnum = typeof AnnotationTypeEnumSchema.infer

export const AssetReadSchema = type({
  'uuid?': 'string.uuid',
  filename: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'owner?': BasicUserSchema,
  'guide_id?': 'number.integer',
})

export type AssetRead = typeof AssetReadSchema.infer

export const AssetWriteRequestSchema = type({ guide_id: 'number.integer', file: 'File' })

export type AssetWriteRequest = typeof AssetWriteRequestSchema.infer

export const InputTypeEnumSchema = type(
  "'checkbox' | 'radio' | 'number' | 'text' | 'select'",
).describe(
  '* `checkbox` - CHECKBOX\n* `radio` - RADIO\n* `number` - NUMBER\n* `text` - TEXT\n* `select` - SELECT',
)

export type InputTypeEnum = typeof InputTypeEnumSchema.infer

export const AttributeSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  mutable: 'boolean',
  input_type: InputTypeEnumSchema,
  'default_value?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  values: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).array(),
})

export type Attribute = typeof AttributeSchema.infer

export const ComparatorEnumSchema = type("'exact' | 'levenshtein'").describe(
  '* `exact` - exact\n* `levenshtein` - levenshtein',
)

export type ComparatorEnum = typeof ComparatorEnumSchema.infer

export const AttributeComparisonDefaultRuleSchema = type({
  'enabled?': 'boolean | null',
  'comparator?': type(type(ComparatorEnumSchema).or(NullEnumSchema)).or('null'),
  'threshold?': 'number >= 0 & number <= 1 | null',
})

export type AttributeComparisonDefaultRule = typeof AttributeComparisonDefaultRuleSchema.infer

export const AttributeComparisonRuleSchema = type({
  spec_id: type('number.integer').describe('AttributeSpec id to override.'),
  enabled: 'boolean',
  'comparator?': type(type(ComparatorEnumSchema).or(NullEnumSchema)).or('null'),
  'threshold?': 'number >= 0 & number <= 1 | null',
})

export type AttributeComparisonRule = typeof AttributeComparisonRuleSchema.infer

export const AttributeComparisonSchema = type({
  'default?': type(AttributeComparisonDefaultRuleSchema).or('null'),
  'rules?': type(AttributeComparisonRuleSchema).array(),
})

export type AttributeComparison = typeof AttributeComparisonSchema.infer

export const AttributeComparisonDefaultRuleRequestSchema = type({
  'enabled?': 'boolean | null',
  'comparator?': type(type(ComparatorEnumSchema).or(NullEnumSchema)).or('null'),
  'threshold?': 'number >= 0 & number <= 1 | null',
})

export type AttributeComparisonDefaultRuleRequest =
  typeof AttributeComparisonDefaultRuleRequestSchema.infer

export const AttributeComparisonRuleRequestSchema = type({
  spec_id: type('number.integer').describe('AttributeSpec id to override.'),
  enabled: 'boolean',
  'comparator?': type(type(ComparatorEnumSchema).or(NullEnumSchema)).or('null'),
  'threshold?': 'number >= 0 & number <= 1 | null',
})

export type AttributeComparisonRuleRequest = typeof AttributeComparisonRuleRequestSchema.infer

export const AttributeComparisonRequestSchema = type({
  'default?': type(AttributeComparisonDefaultRuleRequestSchema).or('null'),
  'rules?': type(AttributeComparisonRuleRequestSchema).array(),
})

export type AttributeComparisonRequest = typeof AttributeComparisonRequestSchema.infer

export const AttributeRequestSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  mutable: 'boolean',
  input_type: InputTypeEnumSchema,
  'default_value?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  values: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).array(),
  'deleted?': type('boolean').describe('Delete the attribute and all related annotation values.'),
})

export type AttributeRequest = typeof AttributeRequestSchema.infer

export const AttributeValSchema = type({
  spec_id: 'number.integer',
  value: type('string').narrow(
    (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
  ),
})

export type AttributeVal = typeof AttributeValSchema.infer

export const AttributeValRequestSchema = type({
  spec_id: 'number.integer',
  value: type('string').narrow(
    (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
  ),
})

export type AttributeValRequest = typeof AttributeValRequestSchema.infer

export const BasicOrganizationSchema = type({
  'id?': 'number.integer',
  'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
})

export type BasicOrganization = typeof BasicOrganizationSchema.infer

export const BasicUserRequestSchema = type({
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
})

export type BasicUserRequest = typeof BasicUserRequestSchema.infer

export const BlankEnumSchema = type("''")

export type BlankEnum = typeof BlankEnumSchema.infer

export const ChapterMetadataSchema = type({ 'title?': 'string' })

export type ChapterMetadata = typeof ChapterMetadataSchema.infer

export const ChapterSchema = type({
  id: 'number.integer',
  start: 'number.integer',
  stop: 'number.integer',
  metadata: ChapterMetadataSchema,
})

export type Chapter = typeof ChapterSchema.infer

export const ChunkTypeSchema = type("'video' | 'imageset' | 'audio_mp3'").describe(
  '* `video` - VIDEO\n* `imageset` - IMAGESET\n* `audio_mp3` - AUDIO_MP3',
)

export type ChunkType = typeof ChunkTypeSchema.infer

export const EventSchema = type({
  scope: 'string',
  'obj_name?': 'string | null',
  'obj_id?': 'number.integer | null',
  'obj_val?': 'string | null',
  'source?': 'string | null',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'count?': 'number.integer | null',
  'duration?': 'number.integer',
  'project_id?': 'number.integer | null',
  'task_id?': 'number.integer | null',
  'job_id?': 'number.integer | null',
  'user_id?': 'number.integer | null',
  'user_name?': 'string | null',
  'user_email?': 'string | null',
  'org_id?': 'number.integer | null',
  'org_slug?': 'string | null',
  'payload?': 'string | null',
})

export type Event = typeof EventSchema.infer

export const ClientEventsSchema = type({
  'events?': type(EventSchema).array(),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ClientEvents = typeof ClientEventsSchema.infer

export const EventRequestSchema = type({
  scope: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'obj_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'obj_id?': 'number.integer | null',
  'obj_val?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'source?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'count?': 'number.integer | null',
  'duration?': 'number.integer',
  'project_id?': 'number.integer | null',
  'task_id?': 'number.integer | null',
  'job_id?': 'number.integer | null',
  'user_id?': 'number.integer | null',
  'user_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'user_email?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'org_id?': 'number.integer | null',
  'org_slug?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'payload?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
})

export type EventRequest = typeof EventRequestSchema.infer

export const ClientEventsRequestSchema = type({
  'events?': type(EventRequestSchema).array(),
  'previous_event?': type(EventRequestSchema).or('null'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ClientEventsRequest = typeof ClientEventsRequestSchema.infer

export const FileInfoTypeEnumSchema = type("'REG' | 'DIR'").describe('* `REG` - REG\n* `DIR` - DIR')

export type FileInfoTypeEnum = typeof FileInfoTypeEnumSchema.infer

export const FileInfoSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  type: FileInfoTypeEnumSchema,
  mime_type: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
})

export type FileInfo = typeof FileInfoSchema.infer

export const CloudStorageContentSchema = type({
  'next?': type('string | null').describe(
    'This token is used to continue listing files in the bucket.',
  ),
  content: type(FileInfoSchema).array(),
})

export type CloudStorageContent = typeof CloudStorageContentSchema.infer

export const ProviderTypeEnumSchema = type(
  "'AWS_S3_BUCKET' | 'AZURE_CONTAINER' | 'GOOGLE_CLOUD_STORAGE'",
).describe(
  '* `AWS_S3_BUCKET` - Amazon S3\n* `AZURE_CONTAINER` - Azure Blob Storage\n* `GOOGLE_CLOUD_STORAGE` - Google Cloud Storage',
)

export type ProviderTypeEnum = typeof ProviderTypeEnumSchema.infer

export const CredentialsTypeEnumSchema = type(
  "'KEY_SECRET_KEY_PAIR' | 'ACCOUNT_NAME_TOKEN_PAIR' | 'KEY_FILE_PATH' | 'ANONYMOUS_ACCESS' | 'CONNECTION_STRING'",
).describe(
  '* `KEY_SECRET_KEY_PAIR` - KEY_SECRET_KEY_PAIR\n* `ACCOUNT_NAME_TOKEN_PAIR` - ACCOUNT_NAME_TOKEN_PAIR\n* `KEY_FILE_PATH` - KEY_FILE_PATH\n* `ANONYMOUS_ACCESS` - ANONYMOUS_ACCESS\n* `CONNECTION_STRING` - CONNECTION_STRING',
)

export type CredentialsTypeEnum = typeof CredentialsTypeEnumSchema.infer

export const CloudStorageReadSchema = type({
  'id?': 'number.integer',
  'owner?': type(BasicUserSchema).or('null'),
  'manifests?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  ).array(),
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  provider_type: ProviderTypeEnumSchema,
  resource: type('string').narrow(
    (data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters'),
  ),
  display_name: type('string').narrow(
    (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
  ),
  credentials_type: CredentialsTypeEnumSchema,
  'specific_attributes?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'description?': 'string',
  'organization?': 'number.integer | null',
})

export type CloudStorageRead = typeof CloudStorageReadSchema.infer

export const CloudStorageWriteRequestSchema = type({
  provider_type: ProviderTypeEnumSchema,
  resource: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
  display_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
  'owner?': BasicUserRequestSchema,
  credentials_type: CredentialsTypeEnumSchema,
  'session_token?': type('string').narrow(
    (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
  ),
  'account_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
  ),
  'key?': type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
  'secret_key?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'connection_string?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'key_file?': 'File',
  'specific_attributes?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'description?': 'string',
  'manifests?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  ).array(),
})

export type CloudStorageWriteRequest = typeof CloudStorageWriteRequestSchema.infer

export const CommentReadSchema = type({
  'id?': 'number.integer',
  'issue?': 'number.integer',
  'owner?': type(BasicUserSchema).or('null'),
  'message?': 'string',
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type CommentRead = typeof CommentReadSchema.infer

export const CommentWriteRequestSchema = type({
  issue: 'number.integer',
  'message?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type CommentWriteRequest = typeof CommentWriteRequestSchema.infer

export const CommentsSummarySchema = type({ 'count?': 'number.integer', 'url?': 'string.url' })

export type CommentsSummary = typeof CommentsSummarySchema.infer

export const ConsensusMergeCreateRequestSchema = type({
  'task_id?': 'number.integer',
  'job_id?': 'number.integer',
})

export type ConsensusMergeCreateRequest = typeof ConsensusMergeCreateRequestSchema.infer

export const ConsensusSettingsSchema = type({
  'id?': 'number.integer',
  'task_id?': 'number.integer',
  'iou_threshold?': type('number >= 0 & number <= 1').describe(
    'Pairwise annotation matching IoU threshold',
  ),
})

export type ConsensusSettings = typeof ConsensusSettingsSchema.infer

export const CreatedViaEnumSchema = type(
  "'registration' | 'social' | 'sso' | 'ldap' | 'invitation'",
).describe(
  '* `registration` - Registration\n* `social` - Social\n* `sso` - SSO\n* `ldap` - LDAP\n* `invitation` - Invitation',
)

export type CreatedViaEnum = typeof CreatedViaEnumSchema.infer

export const CvatUsageReasonEnumSchema = type(
  "'work_project' | 'academic_research' | 'teaching_or_coursework' | 'personal_project'",
).describe(
  '* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
)

export type CvatUsageReasonEnum = typeof CvatUsageReasonEnumSchema.infer

export const FileMetadataTypeEnumSchema = type("'file'").describe('* `file` - file')

export type FileMetadataTypeEnum = typeof FileMetadataTypeEnumSchema.infer

export const FileMetadataSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'type?': FileMetadataTypeEnumSchema,
})

export type FileMetadata = typeof FileMetadataSchema.infer

export const RelatedImageMetadataTypeEnumSchema = type("'related_image'").describe(
  '* `related_image` - related_image',
)

export type RelatedImageMetadataTypeEnum = typeof RelatedImageMetadataTypeEnumSchema.infer

export const RelatedImageMetadataSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'type?': RelatedImageMetadataTypeEnumSchema,
  'intrinsic_matrix?': type(type(type('number[]').and(type('unknown[] == 3'))).array()).and(
    type('unknown[] == 3'),
  ),
  'extrinsic_matrix?': type(type(type('number[]').and(type('unknown[] == 4'))).array()).and(
    type('unknown[] == 3'),
  ),
})

export type RelatedImageMetadata = typeof RelatedImageMetadataSchema.infer

export const RelatedFileMetadataSchema = type(type(FileMetadataSchema).and({ type: "'file'" })).or(
  type(RelatedImageMetadataSchema).and({ type: "'related_image'" }),
)

export type RelatedFileMetadata = typeof RelatedFileMetadataSchema.infer

export const FrameMetaSchema = type({
  'width?': 'number.integer',
  'height?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  related_files: 'number.integer',
  'related_files_metadata?': type(RelatedFileMetadataSchema)
    .array()
    .describe('It is only included in job "meta" responses.'),
  'has_related_context?': 'boolean',
})

export type FrameMeta = typeof FrameMetaSchema.infer

export const StorageTypeSchema = type("'cloud_storage' | 'local' | 'share'").describe(
  '* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL\n* `share` - SHARE',
)

export type StorageType = typeof StorageTypeSchema.infer

export const DataMetaReadSchema = type({
  'chapters?': type(type(ChapterSchema).array()).or('null'),
  chunks_updated_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'chunk_size?': 'number.integer | null',
  'size?': type('number.integer').describe(
    'The number of frames included. Deleted frames do not affect this value.\n',
  ),
  'image_quality?': 'number.integer >= 0 & number.integer <= 100',
  'start_frame?': 'number.integer',
  'stop_frame?': 'number.integer',
  'frame_filter?': 'string',
  frames: type(type(FrameMetaSchema).array()).or('null'),
  deleted_frames: 'number.integer >= 0[]',
  'included_frames?': type('number.integer >= 0[] | null').describe(
    'A list of valid frame ids. The None value means all frames are included.\n',
  ),
  'storage?': StorageTypeSchema,
  'cloud_storage_id?': 'number.integer | null',
})

export type DataMetaRead = typeof DataMetaReadSchema.infer

export const StorageMethodSchema = type("'cache' | 'file_system'").describe(
  '* `cache` - CACHE\n* `file_system` - FILE_SYSTEM',
)

export type StorageMethod = typeof StorageMethodSchema.infer

export const SortingMethodSchema = type(
  "'lexicographical' | 'natural' | 'predefined' | 'random'",
).describe(
  '* `lexicographical` - LEXICOGRAPHICAL\n* `natural` - NATURAL\n* `predefined` - PREDEFINED\n* `random` - RANDOM',
)

export type SortingMethod = typeof SortingMethodSchema.infer

export const ValidationModeSchema = type("'gt' | 'gt_pool'").describe(
  '* `gt` - GT\n* `gt_pool` - GT_POOL',
)

export type ValidationMode = typeof ValidationModeSchema.infer

export const FrameSelectionMethodSchema = type(
  "'random_uniform' | 'random_per_job' | 'manual'",
).describe(
  '* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
)

export type FrameSelectionMethod = typeof FrameSelectionMethodSchema.infer

export const ValidationParamsRequestSchema = type({
  mode: ValidationModeSchema,
  'frame_selection_method?': FrameSelectionMethodSchema,
  'random_seed?': type('number.integer >= 0').describe(
    'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
  ),
  'frames?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .array()
    .describe(
      'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
    ),
  'frame_count?': type('number.integer >= 1').describe(
    'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
  ),
  'frame_share?': type('number').describe(
    'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
  ),
  'frames_per_job_count?': type('number.integer >= 1').describe(
    'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
  ),
  'frames_per_job_share?': type('number').describe(
    'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
  ),
})

export type ValidationParamsRequest = typeof ValidationParamsRequestSchema.infer

export const DataRequestSchema = type({
  'chunk_size?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'Maximum number of frames per chunk',
  ),
  'image_quality?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Image quality to use during annotation, required for image and video-based tasks',
  ),
  'start_frame?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'First frame index',
  ),
  'stop_frame?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Last frame index',
  ),
  'frame_filter?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe("Frame filter. The only supported syntax is: 'step=N'"),
  'client_files?': type('File[]').describe(
    '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
  ),
  'server_files?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .array()
    .describe(
      '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
    ),
  'remote_files?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .array()
    .describe(
      '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
    ),
  'use_zip_chunks?': type('boolean').describe(
    'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
  ),
  'server_files_exclude?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .array()
    .describe(
      "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
    ),
  'cloud_storage_id?': type('number.integer | null').describe(
    'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
  ),
  'use_cache?': type('boolean').describe(
    'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
  ),
  'copy_data?': type('boolean').describe(
    'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
  ),
  'storage_method?': StorageMethodSchema,
  'sorting_method?': SortingMethodSchema,
  'filename_pattern?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
    ),
  'job_file_mapping?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    ).array(),
  )
    .array()
    .describe(
      '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
    ),
  'upload_file_order?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .array()
    .describe(
      'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
    ),
  'validation_params?': type(ValidationParamsRequestSchema).or('null'),
}).describe(
  'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
)

export type DataRequest = typeof DataRequestSchema.infer

export const RqIdSchema = type({ rq_id: type('string').describe('Request id') })

export type RqId = typeof RqIdSchema.infer

export const DataResponseSchema = type(RqIdSchema).or('File')

export type DataResponse = typeof DataResponseSchema.infer

export const DatasetFileRequestSchema = type({ dataset_file: 'File' })

export type DatasetFileRequest = typeof DatasetFileRequestSchema.infer

export const DatasetFormatSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  ext: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  version: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  enabled: 'boolean',
  dimension: type('string').narrow(
    (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
  ),
})

export type DatasetFormat = typeof DatasetFormatSchema.infer

export const DatasetFormatsSchema = type({
  importers: type(DatasetFormatSchema).array(),
  exporters: type(DatasetFormatSchema).array(),
})

export type DatasetFormats = typeof DatasetFormatsSchema.infer

export const EventGroupSchema = type({ 'display_name?': 'string' })

export type EventGroup = typeof EventGroupSchema.infer

export const WebhooksEventSchema = type({ 'key?': 'string', 'group?': EventGroupSchema })

export type WebhooksEvent = typeof WebhooksEventSchema.infer

export const EventsSchema = type({
  webhook_type: AllWebhookTypeSchema,
  'events?': type(WebhooksEventSchema).array(),
})

export type Events = typeof EventsSchema.infer

export const EventsEnumSchema = type
  .enumerated(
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
  )
  .describe(
    '* `completed:request[calculate:quality]` - COMPLETED:REQUEST[CALCULATE:QUALITY]\n* `completed:request[create:task]` - COMPLETED:REQUEST[CREATE:TASK]\n* `completed:request[export:annotations]` - COMPLETED:REQUEST[EXPORT:ANNOTATIONS]\n* `completed:request[export:backup]` - COMPLETED:REQUEST[EXPORT:BACKUP]\n* `completed:request[export:dataset]` - COMPLETED:REQUEST[EXPORT:DATASET]\n* `completed:request[merge:job]` - COMPLETED:REQUEST[MERGE:JOB]\n* `completed:request[merge:task]` - COMPLETED:REQUEST[MERGE:TASK]\n* `create:comment` - CREATE:COMMENT\n* `create:invitation` - CREATE:INVITATION\n* `create:issue` - CREATE:ISSUE\n* `create:job` - CREATE:JOB\n* `create:membership` - CREATE:MEMBERSHIP\n* `create:organization` - CREATE:ORGANIZATION\n* `create:project` - CREATE:PROJECT\n* `create:task` - CREATE:TASK\n* `create:user` - CREATE:USER\n* `delete:comment` - DELETE:COMMENT\n* `delete:invitation` - DELETE:INVITATION\n* `delete:issue` - DELETE:ISSUE\n* `delete:job` - DELETE:JOB\n* `delete:membership` - DELETE:MEMBERSHIP\n* `delete:organization` - DELETE:ORGANIZATION\n* `delete:project` - DELETE:PROJECT\n* `delete:task` - DELETE:TASK\n* `delete:user` - DELETE:USER\n* `update:comment` - UPDATE:COMMENT\n* `update:issue` - UPDATE:ISSUE\n* `update:job` - UPDATE:JOB\n* `update:membership` - UPDATE:MEMBERSHIP\n* `update:organization` - UPDATE:ORGANIZATION\n* `update:project` - UPDATE:PROJECT\n* `update:task` - UPDATE:TASK\n* `update:user` - UPDATE:USER',
  )

export type EventsEnum = typeof EventsEnumSchema.infer

export const ExtrapolationEnumSchema = type("'clamp'").describe('* `clamp` - clamp')

export type ExtrapolationEnum = typeof ExtrapolationEnumSchema.infer

export const FunctionCallParamsSchema = type({
  id: type('string | null').describe('The name of the function'),
  task: type('number.integer | null').describe('The id of the task'),
  'job?': type('number.integer').describe('The id of the job'),
  threshold: 'number | null',
})

export type FunctionCallParams = typeof FunctionCallParamsSchema.infer

export const FunctionCallSchema = type({
  id: type('string').describe('Request id'),
  function: FunctionCallParamsSchema,
  status: 'string | null',
  'progress?': 'number.integer | null',
  enqueued: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  started: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  ended: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'exc_info?': 'string | null',
})

export type FunctionCall = typeof FunctionCallSchema.infer

export const SublabelMappingEntryRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'attributes?': type({
    '[string]': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  }),
})

export type SublabelMappingEntryRequest = typeof SublabelMappingEntryRequestSchema.infer

export const LabelMappingEntryRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'attributes?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  }),
  'sublabels?': type({ '[string]': SublabelMappingEntryRequestSchema }).describe(
    'Label mapping for from the model to the task sublabels within a parent label',
  ),
})

export type LabelMappingEntryRequest = typeof LabelMappingEntryRequestSchema.infer

export const FunctionCallRequestSchema = type({
  function: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the function to execute'),
  task: type('number.integer').describe('The id of the task to be annotated'),
  'job?': type('number.integer').describe('The id of the job to be annotated'),
  'max_distance?': 'number.integer',
  'threshold?': 'number',
  'cleanup?': type('boolean').describe('Whether existing annotations should be removed'),
  'convMaskToPoly?': type('boolean').describe('Deprecated; use conv_mask_to_poly instead'),
  'conv_mask_to_poly?': type('boolean').describe('Convert mask shapes to polygons'),
  'mapping?': type({ '[string]': LabelMappingEntryRequestSchema }).describe(
    'Label mapping from the model to the task labels',
  ),
  'roi?': type('number.integer[]')
    .and(type('unknown[] == 4'))
    .describe('Region of interest as [xtl, ytl, xbr, ybr]'),
})

export type FunctionCallRequest = typeof FunctionCallRequestSchema.infer

export const GroundTruthJobCreateTypeEnumSchema = type("'ground_truth'").describe(
  '* `ground_truth` - GROUND_TRUTH',
)

export type GroundTruthJobCreateTypeEnum = typeof GroundTruthJobCreateTypeEnumSchema.infer

export const GroundTruthJobCreateRequestSchema = type({
  'assignee?': 'number.integer | null',
  type: GroundTruthJobCreateTypeEnumSchema,
  task_id: 'number.integer',
  'frame_selection_method?': FrameSelectionMethodSchema,
  'frames?': type('number.integer >= 0[]').describe(
    'The list of frame ids. Applicable only to the "manual" frame selection method\n',
  ),
  'frame_count?': type('number.integer >= 1').describe(
    'The number of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
  ),
  'frame_share?': type('number').describe(
    'The share of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
  ),
  'frames_per_job_count?': type('number.integer >= 1').describe(
    'The number of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
  ),
  'frames_per_job_share?': type('number').describe(
    'The share of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
  ),
  'random_seed?': type('number.integer >= 0').describe(
    'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
  ),
})

export type GroundTruthJobCreateRequest = typeof GroundTruthJobCreateRequestSchema.infer

export const InputEnumSchema = type("'gt.shape_area'").describe('* `gt.shape_area` - gt.shape_area')

export type InputEnum = typeof InputEnumSchema.infer

export const RoleEnumSchema = type("'worker' | 'supervisor' | 'maintainer' | 'owner'").describe(
  '* `worker` - Worker\n* `supervisor` - Supervisor\n* `maintainer` - Maintainer\n* `owner` - Owner',
)

export type RoleEnum = typeof RoleEnumSchema.infer

export const InvitationReadSchema = type({
  'key?': 'string',
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  owner: type(BasicUserSchema).or('null'),
  role: RoleEnumSchema,
  user: BasicUserSchema,
  organization: 'number.integer',
  'expired?': 'boolean | null',
  'accepted?': 'boolean',
  organization_info: BasicOrganizationSchema,
})

export type InvitationRead = typeof InvitationReadSchema.infer

export const InvitationWriteRequestSchema = type({
  role: RoleEnumSchema,
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type InvitationWriteRequest = typeof InvitationWriteRequestSchema.infer

export const IssueReadSchema = type({
  'id?': 'number.integer',
  'frame?': 'number.integer',
  position: 'number[]',
  'job?': 'number.integer',
  'owner?': type(BasicUserSchema).or('null'),
  'assignee?': type(BasicUserSchema).or('null'),
  'created_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'updated_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'resolved?': 'boolean',
  comments: CommentsSummarySchema,
})

export type IssueRead = typeof IssueReadSchema.infer

export const IssueWriteRequestSchema = type({
  frame: 'number.integer >= 0 & number.integer <= 2147483647',
  position: 'number[]',
  job: 'number.integer',
  'assignee?': 'number.integer | null',
  message: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'resolved?': 'boolean',
})

export type IssueWriteRequest = typeof IssueWriteRequestSchema.infer

export const IssuesSummarySchema = type({ 'url?': 'string.url', 'count?': 'number.integer' })

export type IssuesSummary = typeof IssuesSummarySchema.infer

export const JobStatusSchema = type("'annotation' | 'validation' | 'completed'").describe(
  '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `completed` - COMPLETED',
)

export type JobStatus = typeof JobStatusSchema.infer

export const JobStageSchema = type("'annotation' | 'validation' | 'acceptance'").describe(
  '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `acceptance` - ACCEPTANCE',
)

export type JobStage = typeof JobStageSchema.infer

export const OperationStatusSchema = type(
  "'new' | 'in progress' | 'completed' | 'rejected'",
).describe(
  '* `new` - NEW\n* `in progress` - IN_PROGRESS\n* `completed` - COMPLETED\n* `rejected` - REJECTED',
)

export type OperationStatus = typeof OperationStatusSchema.infer

export const LabelsSummarySchema = type({ 'url?': 'string.url' })

export type LabelsSummary = typeof LabelsSummarySchema.infer

export const JobTypeSchema = type("'annotation' | 'ground_truth' | 'replica'").describe(
  '* `annotation` - ANNOTATION\n* `ground_truth` - GROUND_TRUTH\n* `replica` - REPLICA',
)

export type JobType = typeof JobTypeSchema.infer

export const LocationEnumSchema = type("'cloud_storage' | 'local'").describe(
  '* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL',
)

export type LocationEnum = typeof LocationEnumSchema.infer

export const StorageSchema = type({
  'id?': 'number.integer',
  'location?': LocationEnumSchema,
  'cloud_storage_id?': 'number.integer | null',
})

export type Storage = typeof StorageSchema.infer

export const JobReadSchema = type({
  'url?': 'string.url',
  'id?': 'number.integer',
  'task_id?': 'number.integer',
  'task_name?': 'string | null',
  'project_id?': 'number.integer | null',
  'project_name?': 'string | null',
  'assignee?': type(BasicUserSchema).or('null'),
  'guide_id?': 'number.integer | null',
  'dimension?': 'string',
  'mode?': 'string',
  'media_type?': 'string',
  'bug_tracker?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  ).or('null'),
  'status?': JobStatusSchema,
  'stage?': JobStageSchema,
  'state?': OperationStatusSchema,
  'frame_count?': 'number.integer',
  'start_frame?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stop_frame?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data_chunk_size?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'data_compressed_chunk_type?': ChunkTypeSchema,
  'data_original_chunk_type?': ChunkTypeSchema,
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  issues: IssuesSummarySchema,
  labels: LabelsSummarySchema,
  'type?': JobTypeSchema,
  'organization?': 'number.integer | null',
  'target_storage?': type(StorageSchema).or('null'),
  'source_storage?': type(StorageSchema).or('null'),
  'assignee_updated_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'parent_job_id?': 'number.integer | null',
  'replicas_count?': 'number.integer',
})

export type JobRead = typeof JobReadSchema.infer

export const JobValidationLayoutReadSchema = type({
  'honeypot_count?': 'number.integer >= 0',
  'honeypot_frames?': type('number.integer >= 0[]').describe(
    'The list of frame ids for honeypots in the job\n',
  ),
  'honeypot_real_frames?': type('number.integer >= 0[]').describe(
    'The list of real (validation) frame ids for honeypots in the job\n',
  ),
})

export type JobValidationLayoutRead = typeof JobValidationLayoutReadSchema.infer

export const ReplicaJobCreateTypeEnumSchema = type("'replica'").describe('* `replica` - REPLICA')

export type ReplicaJobCreateTypeEnum = typeof ReplicaJobCreateTypeEnumSchema.infer

export const ReplicaJobCreateRequestSchema = type({
  'assignee?': 'number.integer | null',
  type: ReplicaJobCreateTypeEnumSchema,
  task_id: 'number.integer',
  parent_job_id: 'number.integer',
})

export type ReplicaJobCreateRequest = typeof ReplicaJobCreateRequestSchema.infer

export const JobWriteRequestSchema = type(
  type(GroundTruthJobCreateRequestSchema).and({ type: "'ground_truth'" }),
).or(type(ReplicaJobCreateRequestSchema).and({ type: "'replica'" }))

export type JobWriteRequest = typeof JobWriteRequestSchema.infer

export const JobsSummarySchema = type({
  'count?': 'number.integer',
  completed: 'number.integer | null',
  validation: 'number.integer | null',
  'url?': 'string.url',
})

export type JobsSummary = typeof JobsSummarySchema.infer

export const LabelTypeSchema = type(
  "'any' | 'cuboid' | 'ellipse' | 'mask' | 'points' | 'polygon' | 'polyline' | 'rectangle' | 'skeleton' | 'interval' | 'tag'",
).describe(
  '* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
)

export type LabelType = typeof LabelTypeSchema.infer

export const SublabelSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'color?': type('string').describe(
    'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
  ),
  'attributes?': type(AttributeSchema)
    .array()
    .describe(
      'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    ),
  'type?': LabelTypeSchema.describe(
    'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  ),
  'has_parent?': 'boolean',
})

export type Sublabel = typeof SublabelSchema.infer

export const LabelSchema = type({
  'id?': 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'color?': type('string').describe(
    'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
  ),
  'attributes?': type(AttributeSchema)
    .array()
    .describe(
      'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    ),
  'type?': LabelTypeSchema.describe(
    'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  ),
  'svg?': 'string',
  'sublabels?': type(SublabelSchema).array(),
  'project_id?': 'number.integer | null',
  'task_id?': 'number.integer | null',
  'parent_id?': 'number.integer | null',
  'has_parent?': 'boolean',
})

export type Label = typeof LabelSchema.infer

export const LabeledImageSchema = type({
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': 'string',
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValSchema).array(),
})

export type LabeledImage = typeof LabeledImageSchema.infer

export const SubLabeledShapeSchema = type({
  type: ShapeTypeSchema,
  'occluded?': 'boolean',
  'outside?': 'boolean',
  'z_order?': 'number.integer',
  'rotation?': 'number >= 0 & number <= 360',
  'points?': 'number[]',
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': 'string',
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValSchema).array(),
  'score?': 'number >= 0 & number <= 1',
})

export type SubLabeledShape = typeof SubLabeledShapeSchema.infer

export const LabeledShapeSchema = type({
  type: ShapeTypeSchema,
  'occluded?': 'boolean',
  'outside?': 'boolean',
  'z_order?': 'number.integer',
  'rotation?': 'number >= 0 & number <= 360',
  'points?': 'number[]',
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': 'string',
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValSchema).array(),
  'score?': 'number >= 0 & number <= 1',
  'elements?': type(SubLabeledShapeSchema).array(),
})

export type LabeledShape = typeof LabeledShapeSchema.infer

export const TrackedShapeSchema = type({
  type: ShapeTypeSchema,
  'occluded?': 'boolean',
  'outside?': 'boolean',
  'z_order?': 'number.integer',
  'rotation?': 'number >= 0 & number <= 360',
  'points?': 'number[]',
  'attributes?': type(AttributeValSchema).array(),
  'id?': 'number.integer | null',
  frame: 'number.integer >= 0',
})

export type TrackedShape = typeof TrackedShapeSchema.infer

export const SubLabeledTrackSchema = type({
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': 'string',
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValSchema).array(),
  shapes: type(TrackedShapeSchema).array(),
})

export type SubLabeledTrack = typeof SubLabeledTrackSchema.infer

export const LabeledTrackSchema = type({
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': 'string',
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValSchema).array(),
  shapes: type(TrackedShapeSchema).array(),
  'elements?': type(SubLabeledTrackSchema).array(),
})

export type LabeledTrack = typeof LabeledTrackSchema.infer

export const LabeledIntervalSchema = type({
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': 'string',
  'attributes?': type(AttributeValSchema).array(),
  'score?': 'number >= 0 & number <= 1',
  start: type('number.integer >= 0').describe('Must be within the task frame bounds.'),
  stop: type('number.integer >= 0 | null').describe(
    'Exclusive interval end. May be one greater than the task stop frame.',
  ),
})

export type LabeledInterval = typeof LabeledIntervalSchema.infer

export const LabeledDataSchema = type({
  'version?': 'number.integer',
  'tags?': type(LabeledImageSchema).array(),
  'shapes?': type(LabeledShapeSchema).array(),
  'tracks?': type(LabeledTrackSchema).array(),
  'intervals?': type(LabeledIntervalSchema).array(),
})

export type LabeledData = typeof LabeledDataSchema.infer

export const LabeledImageRequestSchema = type({
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValRequestSchema).array(),
})

export type LabeledImageRequest = typeof LabeledImageRequestSchema.infer

export const SubLabeledShapeRequestSchema = type({
  type: ShapeTypeSchema,
  'occluded?': 'boolean',
  'outside?': 'boolean',
  'z_order?': 'number.integer',
  'rotation?': 'number >= 0 & number <= 360',
  'points?': 'number[]',
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValRequestSchema).array(),
  'score?': 'number >= 0 & number <= 1',
})

export type SubLabeledShapeRequest = typeof SubLabeledShapeRequestSchema.infer

export const LabeledShapeRequestSchema = type({
  type: ShapeTypeSchema,
  'occluded?': 'boolean',
  'outside?': 'boolean',
  'z_order?': 'number.integer',
  'rotation?': 'number >= 0 & number <= 360',
  'points?': 'number[]',
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValRequestSchema).array(),
  'score?': 'number >= 0 & number <= 1',
  'elements?': type(SubLabeledShapeRequestSchema).array(),
})

export type LabeledShapeRequest = typeof LabeledShapeRequestSchema.infer

export const TrackedShapeRequestSchema = type({
  type: ShapeTypeSchema,
  'occluded?': 'boolean',
  'outside?': 'boolean',
  'z_order?': 'number.integer',
  'rotation?': 'number >= 0 & number <= 360',
  'points?': 'number[]',
  'attributes?': type(AttributeValRequestSchema).array(),
  'id?': 'number.integer | null',
  frame: 'number.integer >= 0',
})

export type TrackedShapeRequest = typeof TrackedShapeRequestSchema.infer

export const SubLabeledTrackRequestSchema = type({
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValRequestSchema).array(),
  shapes: type(TrackedShapeRequestSchema).array(),
})

export type SubLabeledTrackRequest = typeof SubLabeledTrackRequestSchema.infer

export const LabeledTrackRequestSchema = type({
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValRequestSchema).array(),
  shapes: type(TrackedShapeRequestSchema).array(),
  'elements?': type(SubLabeledTrackRequestSchema).array(),
})

export type LabeledTrackRequest = typeof LabeledTrackRequestSchema.infer

export const LabeledIntervalRequestSchema = type({
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'attributes?': type(AttributeValRequestSchema).array(),
  'score?': 'number >= 0 & number <= 1',
  start: type('number.integer >= 0').describe('Must be within the task frame bounds.'),
  stop: type('number.integer >= 0 | null').describe(
    'Exclusive interval end. May be one greater than the task stop frame.',
  ),
})

export type LabeledIntervalRequest = typeof LabeledIntervalRequestSchema.infer

export const LabeledDataRequestSchema = type({
  'version?': 'number.integer',
  'tags?': type(LabeledImageRequestSchema).array(),
  'shapes?': type(LabeledShapeRequestSchema).array(),
  'tracks?': type(LabeledTrackRequestSchema).array(),
  'intervals?': type(LabeledIntervalRequestSchema).array(),
})

export type LabeledDataRequest = typeof LabeledDataRequestSchema.infer

export const LoginSerializerExRequestSchema = type({
  'username?': 'string',
  'email?': 'string.email',
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type LoginSerializerExRequest = typeof LoginSerializerExRequestSchema.infer

export const MembershipReadSchema = type({
  'id?': 'number.integer',
  user: BasicUserSchema,
  'organization?': 'number.integer',
  'is_active?': 'boolean',
  'joined_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'role?': RoleEnumSchema,
  'invitation?': 'string | null',
})

export type MembershipRead = typeof MembershipReadSchema.infer

export const PlannedActivitiesEnumSchema = type(
  "'set_up_projects' | 'annotate_data' | 'review_quality' | 'manage_annotators' | 'connect_models' | 'evaluate_for_organization'",
).describe(
  '* `set_up_projects` - set_up_projects\n* `annotate_data` - annotate_data\n* `review_quality` - review_quality\n* `manage_annotators` - manage_annotators\n* `connect_models` - connect_models\n* `evaluate_for_organization` - evaluate_for_organization',
)

export type PlannedActivitiesEnum = typeof PlannedActivitiesEnumSchema.infer

export const UserSchema = type({
  'url?': 'string.url',
  'id?': 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  groups: 'string[]',
  'is_staff?': type('boolean').describe(
    'Designates whether the user can log into this admin site.',
  ),
  'is_superuser?': type('boolean').describe(
    'Designates that this user has all permissions without explicitly assigning them.',
  ),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'date_joined?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'has_analytics_access?': 'boolean | null',
  'cvat_usage_reason?': type(CvatUsageReasonEnumSchema)
    .or(BlankEnumSchema)
    .describe(
      'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
    ),
  'primary_role?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('A predefined role code or custom role text.'),
  'planned_activities?': type(type(PlannedActivitiesEnumSchema).array())
    .and(type('unknown[] <= 6'))
    .describe('Predefined activity codes selected by the user.'),
  'data_types?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 6'))
    .describe('Predefined data type codes and optionally one custom value.'),
  'discovery_source?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('A predefined discovery source code or custom text.'),
  'email_verified?': 'boolean | null',
  'created_via?': type(type(CreatedViaEnumSchema).or(NullEnumSchema)).or('null'),
})

export type User = typeof UserSchema.infer

export const MetaUserSchema = type(UserSchema).or(BasicUserSchema)

export type MetaUser = typeof MetaUserSchema.infer

export const OnlineFunctionCallRequestSchema = type({
  'job?': 'number.integer',
  'task?': 'number.integer',
})

export type OnlineFunctionCallRequest = typeof OnlineFunctionCallRequestSchema.infer

export const OrganizationReadSchema = type({
  'id?': 'number.integer',
  'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
  'name?': 'string',
  'description?': 'string',
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contact?': 'unknown',
  owner: type(BasicUserSchema).or('null'),
})

export type OrganizationRead = typeof OrganizationReadSchema.infer

export const OrganizationWriteRequestSchema = type({
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'description?': 'string',
  'contact?': 'unknown',
})

export type OrganizationWriteRequest = typeof OrganizationWriteRequestSchema.infer

export const PaginatedAccessTokenReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(AccessTokenReadSchema).array(),
})

export type PaginatedAccessTokenReadList = typeof PaginatedAccessTokenReadListSchema.infer

export const PaginatedAnnotationConflictListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(AnnotationConflictSchema).array(),
})

export type PaginatedAnnotationConflictList = typeof PaginatedAnnotationConflictListSchema.infer

export const PaginatedCloudStorageReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(CloudStorageReadSchema).array(),
})

export type PaginatedCloudStorageReadList = typeof PaginatedCloudStorageReadListSchema.infer

export const PaginatedCommentReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(CommentReadSchema).array(),
})

export type PaginatedCommentReadList = typeof PaginatedCommentReadListSchema.infer

export const PaginatedConsensusSettingsListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(ConsensusSettingsSchema).array(),
})

export type PaginatedConsensusSettingsList = typeof PaginatedConsensusSettingsListSchema.infer

export const PaginatedInvitationReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(InvitationReadSchema).array(),
})

export type PaginatedInvitationReadList = typeof PaginatedInvitationReadListSchema.infer

export const PaginatedIssueReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(IssueReadSchema).array(),
})

export type PaginatedIssueReadList = typeof PaginatedIssueReadListSchema.infer

export const PaginatedJobReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(JobReadSchema).array(),
})

export type PaginatedJobReadList = typeof PaginatedJobReadListSchema.infer

export const PaginatedLabelListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(LabelSchema).array(),
})

export type PaginatedLabelList = typeof PaginatedLabelListSchema.infer

export const PaginatedMembershipReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(MembershipReadSchema).array(),
})

export type PaginatedMembershipReadList = typeof PaginatedMembershipReadListSchema.infer

export const PaginatedMetaUserListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(MetaUserSchema).array(),
})

export type PaginatedMetaUserList = typeof PaginatedMetaUserListSchema.infer

export const PaginatedOrganizationReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(OrganizationReadSchema).array(),
})

export type PaginatedOrganizationReadList = typeof PaginatedOrganizationReadListSchema.infer

export const TasksSummarySchema = type({ 'count?': 'number.integer', 'url?': 'string.url' })

export type TasksSummary = typeof TasksSummarySchema.infer

export const ProjectReadSchema = type({
  'url?': 'string.url',
  'id?': 'number.integer',
  'name?': 'string',
  'owner?': type(BasicUserSchema).or('null'),
  'assignee?': type(BasicUserSchema).or('null'),
  'guide_id?': 'number.integer | null',
  'bug_tracker?': 'string',
  'task_subsets?': 'string[]',
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': JobStatusSchema,
  'dimension?': 'string | null',
  'organization?': 'number.integer | null',
  'organization_id?': 'number.integer | null',
  'target_storage?': type(StorageSchema).or('null'),
  'source_storage?': type(StorageSchema).or('null'),
  tasks: TasksSummarySchema,
  labels: LabelsSummarySchema,
  'assignee_updated_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type ProjectRead = typeof ProjectReadSchema.infer

export const PaginatedProjectReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(ProjectReadSchema).array(),
})

export type PaginatedProjectReadList = typeof PaginatedProjectReadListSchema.infer

export const QualityReportTargetSchema = type("'job' | 'task' | 'project'").describe(
  '* `job` - JOB\n* `task` - TASK\n* `project` - PROJECT',
)

export type QualityReportTarget = typeof QualityReportTargetSchema.infer

export const QualityReportTasksSummarySchema = type({
  total: type('number.integer').describe('Total task count'),
  custom: type('number.integer').describe('Tasks with individual settings'),
  not_configured: type('number.integer').describe('Tasks with validation not configured'),
  excluded: type('number.integer').describe('Tasks excluded by filters'),
  included: type('number.integer').describe(
    'Included task count = total - custom - non_configured - excluded',
  ),
  completed: type('number.integer').describe('Tasks with all enabled requirements met'),
})

export type QualityReportTasksSummary = typeof QualityReportTasksSummarySchema.infer

export const QualityReportJobsSummarySchema = type({
  total: type('number.integer').describe('Non-GT jobs in included tasks'),
  excluded: type('number.integer').describe('Jobs excluded by filters'),
  not_checkable: type('number.integer').describe('Included jobs without validation frames'),
  included: type('number.integer').describe('Included job count = total - excluded'),
  completed: type('number.integer').describe('Jobs with all enabled requirements met'),
})

export type QualityReportJobsSummary = typeof QualityReportJobsSummarySchema.infer

export const QualityTargetMetricSchema = type(
  "'accuracy' | 'precision' | 'recall' | 'jaccard_index' | 'dice' | 'mean_accuracy' | 'mean_precision' | 'mean_recall' | 'mean_jaccard_index' | 'mean_dice' | 'label_accuracy' | 'label_precision' | 'label_recall' | 'label_jaccard_index' | 'label_dice'",
).describe(
  '* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
)

export type QualityTargetMetric = typeof QualityTargetMetricSchema.infer

export const QualityReportScoreComponentsSchema = type({
  valid_count: 'number.integer',
  missing_count: 'number.integer',
  extra_count: 'number.integer',
})

export type QualityReportScoreComponents = typeof QualityReportScoreComponentsSchema.infer

export const QualityReportRequirementCalculationStatusEnumSchema = type(
  "'computed' | 'not_computed'",
).describe('* `computed` - computed\n* `not_computed` - not_computed')

export type QualityReportRequirementCalculationStatusEnum =
  typeof QualityReportRequirementCalculationStatusEnumSchema.infer

export const ReasonEnumSchema = type(
  "'no_annotations' | 'filter_no_matches' | 'required_attributes_missing'",
).describe(
  '* `no_annotations` - no_annotations\n* `filter_no_matches` - filter_no_matches\n* `required_attributes_missing` - required_attributes_missing',
)

export type ReasonEnum = typeof ReasonEnumSchema.infer

export const QualityReportRequirementCalculationSchema = type({
  status: QualityReportRequirementCalculationStatusEnumSchema,
  'reason?': type(type(ReasonEnumSchema).or(NullEnumSchema)).or('null'),
})

export type QualityReportRequirementCalculation =
  typeof QualityReportRequirementCalculationSchema.infer

export const QualityReportRequirementSummaryItemSchema = type({
  requirement_id: 'number.integer | null',
  name: 'string',
  metric: QualityTargetMetricSchema,
  score: 'number | null',
  score_components: QualityReportScoreComponentsSchema,
  calculation: QualityReportRequirementCalculationSchema,
  threshold: 'number',
})

export type QualityReportRequirementSummaryItem =
  typeof QualityReportRequirementSummaryItemSchema.infer

export const QualityReportRequirementsSummarySchema = type({
  total: 'number.integer',
  enabled: 'number.integer',
  completed: 'number.integer',
  not_computed: 'number.integer',
  items: type(QualityReportRequirementSummaryItemSchema).array(),
})

export type QualityReportRequirementsSummary = typeof QualityReportRequirementsSummarySchema.infer

export const QualityReportSummarySchema = type({
  total_frames: 'number.integer',
  validation_frames: 'number.integer',
  validation_frame_share: 'number',
  conflict_count: 'number.integer',
  error_count: 'number.integer',
  conflicts_by_type: type({ '[string]': 'number.integer' }),
  'tasks?': QualityReportTasksSummarySchema.describe('Included only in project reports'),
  'jobs?': QualityReportJobsSummarySchema.describe('Included only in task and project reports'),
  'requirements?': QualityReportRequirementsSummarySchema,
})

export type QualityReportSummary = typeof QualityReportSummarySchema.infer

export const QualityReportSchema = type({
  'id?': 'number.integer',
  'job_id?': 'number.integer | null',
  'task_id?': 'number.integer | null',
  'project_id?': 'number.integer | null',
  'parent_id?': 'number.integer | null',
  target: QualityReportTargetSchema,
  summary: QualityReportSummarySchema,
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'target_last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'gt_last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'assignee?': type(BasicUserSchema).or('null'),
})

export type QualityReport = typeof QualityReportSchema.infer

export const PaginatedQualityReportListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(QualityReportSchema).array(),
})

export type PaginatedQualityReportList = typeof PaginatedQualityReportListSchema.infer

export const SimilarityMetricEnumSchema = type(
  "'iou' | 'oks' | 'boundary_f' | 'equality'",
).describe('* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality')

export type SimilarityMetricEnum = typeof SimilarityMetricEnumSchema.infer

export const SimilarityThresholdPolicyTypeEnumSchema = type("'iou'").describe('* `iou` - iou')

export type SimilarityThresholdPolicyTypeEnum = typeof SimilarityThresholdPolicyTypeEnumSchema.infer

export const SimilarityThresholdPolicyModeEnumSchema = type("'constant' | 'linear'").describe(
  '* `constant` - constant\n* `linear` - linear',
)

export type SimilarityThresholdPolicyModeEnum = typeof SimilarityThresholdPolicyModeEnumSchema.infer

export const ThresholdPolicyPointSchema = type({
  x: type('number >= 0').describe('Finite GT shape area in px², strictly greater than zero.'),
  y: 'number >= 0 & number <= 1',
})

export type ThresholdPolicyPoint = typeof ThresholdPolicyPointSchema.infer

export const SimilarityThresholdPolicySchema = type({
  'type?': SimilarityThresholdPolicyTypeEnumSchema.describe(
    'Threshold type. Omitted type is accepted as IoU for compatibility; responses always include it.\n\n* `iou` - iou',
  ),
  mode: SimilarityThresholdPolicyModeEnumSchema,
  'value?': 'number >= 0 & number <= 1',
  'input?': InputEnumSchema,
  'extrapolation?': ExtrapolationEnumSchema,
  'points?': type(ThresholdPolicyPointSchema)
    .array()
    .describe('Required in linear mode: 2-200 points sorted by unique positive GT area.'),
}).describe(
  'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
)

export type SimilarityThresholdPolicy = typeof SimilarityThresholdPolicySchema.infer

export const QualityPointSizeBaseSchema = type("'image_size' | 'group_bbox_size'").describe(
  '* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
)

export type QualityPointSizeBase = typeof QualityPointSizeBaseSchema.infer

export const QualityRequirementListItemSchema = type({
  'id?': 'number.integer',
  'settings_id?': 'number.integer',
  'task_id?': 'number.integer | null',
  'project_id?': 'number.integer | null',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'is_base?': 'boolean',
  'sort_order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filter?': 'string',
  'enabled?': 'boolean',
  'annotation_type?': type(
    type(type(AnnotationTypeEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  ).or('null'),
  'metric?': type(type(QualityTargetMetricSchema).or(NullEnumSchema))
    .or('null')
    .describe(
      'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    ),
  'required_score?': type('number >= 0 & number <= 1 | null').describe(
    'Defines the minimal quality requirements in terms of the selected target metric.',
  ),
  'parent_requirement?': type('number.integer | null').describe(
    'The parent requirement. Child requirements inherit comparison settings from it.',
  ),
  'similarity_metric?': type(
    type(type(SimilarityMetricEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  )
    .or('null')
    .describe(
      "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    ),
  'iou_threshold?': type(type('number >= 0 & number <= 1').or(SimilarityThresholdPolicySchema))
    .or('null')
    .describe(
      "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    ),
  'oks_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
  ),
  'boundary_f_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
  ),
  'boundary_f_tolerance?': type('number >= 0 | null').describe(
    "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
  ),
  'point_size?': type('number >= 0 & number <= 1 | null').describe(
    'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
  ),
  'point_size_base?': type(
    type(type(QualityPointSizeBaseSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  )
    .or('null')
    .describe(
      'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    ),
  'line_thickness?': type('number >= 0 & number <= 1 | null').describe(
    "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
  ),
  'match_orientation?': type('boolean | null').describe(
    'Enables or disables polyline orientation comparison',
  ),
  'line_orientation_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
  ),
  'match_groups?': type('boolean | null').describe(
    'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
  ),
  'group_match_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
  ),
  'check_covered_annotations?': type('boolean | null').describe(
    'Check for partially-covered annotations, useful in segmentation tasks\n',
  ),
  'object_visibility_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
  ),
  'panoptic_comparison?': type('boolean | null').describe(
    'Use only the visible part of the masks and polygons in comparisons\n',
  ),
  'attribute_comparison?': type(AttributeComparisonSchema)
    .or('null')
    .describe(
      'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    ),
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type QualityRequirementListItem = typeof QualityRequirementListItemSchema.infer

export const PaginatedQualityRequirementListItemListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(QualityRequirementListItemSchema).array(),
})

export type PaginatedQualityRequirementListItemList =
  typeof PaginatedQualityRequirementListItemListSchema.infer

export const QualitySettingsSchema = type({
  'id?': 'number.integer',
  'task_id?': 'number.integer | null',
  'project_id?': 'number.integer | null',
  'job_filter?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    ),
  'inherit?': type('boolean').describe(
    'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
  ),
  'max_validations_per_job?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
  ),
  'requirements?': type(QualityRequirementListItemSchema).array(),
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type QualitySettings = typeof QualitySettingsSchema.infer

export const PaginatedQualitySettingsListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(QualitySettingsSchema).array(),
})

export type PaginatedQualitySettingsList = typeof PaginatedQualitySettingsListSchema.infer

export const RequestStatusSchema = type("'queued' | 'started' | 'failed' | 'finished'").describe(
  '* `queued` - Queued\n* `started` - Started\n* `failed` - Failed\n* `finished` - Finished',
)

export type RequestStatus = typeof RequestStatusSchema.infer

export const RequestDataOperationSchema = type({
  type: 'string',
  target: 'string',
  'project_id?': 'number.integer | null',
  'task_id?': 'number.integer | null',
  'job_id?': 'number.integer | null',
  'org_id?': 'number.integer | null',
  'format?': 'string | null',
  'function_id?': 'string | null',
  'lightweight?': 'boolean | null',
})

export type RequestDataOperation = typeof RequestDataOperationSchema.infer

export const UserIdentifiersSchema = type({
  'id?': 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
})

export type UserIdentifiers = typeof UserIdentifiersSchema.infer

export const RequestSchema = type({
  status: RequestStatusSchema,
  'message?': 'string',
  id: 'string',
  operation: RequestDataOperationSchema,
  'progress?': 'number >= 0 & number <= 1 | null',
  created_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'finished_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expiry_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'owner?': UserIdentifiersSchema,
  'result_url?': 'string.url | null',
  'result_id?': 'number.integer | null',
})

export type Request = typeof RequestSchema.infer

export const PaginatedRequestListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(RequestSchema).array(),
})

export type PaginatedRequestList = typeof PaginatedRequestListSchema.infer

export const TaskReadSchema = type({
  'url?': 'string.url',
  'id?': 'number.integer',
  'name?': 'string',
  'project_id?': 'number.integer | null',
  'project_name?': 'string | null',
  'owner?': type(BasicUserSchema).or('null'),
  'assignee?': type(BasicUserSchema).or('null'),
  'bug_tracker?': 'string',
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'overlap?': 'number.integer | null',
  'segment_size?': 'number.integer',
  'initial_replicas?': 'number.integer',
  'status?': JobStatusSchema,
  'data_chunk_size?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'data_original_chunk_type?': ChunkTypeSchema,
  'data_compressed_chunk_type?': ChunkTypeSchema,
  'data_cloud_storage_id?': 'number.integer | null',
  'guide_id?': 'number.integer | null',
  'size?': 'number.integer >= 0 & number.integer <= 2147483647',
  'image_quality?': 'number.integer >= 0 & number.integer <= 32767',
  'data?': 'number.integer | null',
  'dimension?': 'string',
  'mode?': 'string',
  'media_type?': 'string',
  'subset?': 'string',
  'organization_id?': 'number.integer | null',
  'organization?': 'number.integer | null',
  'target_storage?': type(StorageSchema).or('null'),
  'source_storage?': type(StorageSchema).or('null'),
  jobs: JobsSummarySchema,
  labels: LabelsSummarySchema,
  'assignee_updated_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'validation_mode?': type('string | null').describe(
    'Describes how the task validation is performed. Configured at task creation',
  ),
})

export type TaskRead = typeof TaskReadSchema.infer

export const PaginatedTaskReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(TaskReadSchema).array(),
})

export type PaginatedTaskReadList = typeof PaginatedTaskReadListSchema.infer

export const UserGrowthDataSchema = type({
  'id?': 'number.integer',
  'owner?': BasicUserSchema,
  'github_prompt_shown?': 'boolean',
  'github_prompt_support_clicked?': 'boolean',
  'github_prompt_enabled?': 'boolean',
  'promotion_notifications_allowed?': 'boolean',
})

export type UserGrowthData = typeof UserGrowthDataSchema.infer

export const PaginatedUserGrowthDataListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(UserGrowthDataSchema).array(),
})

export type PaginatedUserGrowthDataList = typeof PaginatedUserGrowthDataListSchema.infer

export const WebhookDeliveryReadSchema = type({
  'id?': 'number.integer',
  'webhook_id?': 'number.integer',
  'event?': 'string',
  'status_code?': 'number.integer | null',
  'redelivery?': 'boolean',
  'attempt?': 'number.integer | null',
  'request_duration?': 'number.integer | null',
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'changed_fields?': 'string',
  'request?': 'unknown',
  'response?': 'unknown',
})

export type WebhookDeliveryRead = typeof WebhookDeliveryReadSchema.infer

export const PaginatedWebhookDeliveryReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(WebhookDeliveryReadSchema).array(),
})

export type PaginatedWebhookDeliveryReadList = typeof PaginatedWebhookDeliveryReadListSchema.infer

export const WebhookTypeSchema = type("'organization' | 'project' | 'server'").describe(
  '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER',
)

export type WebhookType = typeof WebhookTypeSchema.infer

export const WebhookContentTypeSchema = type("'application/json'").describe(
  '* `application/json` - JSON',
)

export type WebhookContentType = typeof WebhookContentTypeSchema.infer

export const WebhookReadSchema = type({
  'id?': 'number.integer',
  'url?': 'string.url',
  'target_url?': 'string.url',
  'description?': 'string',
  type: WebhookTypeSchema,
  content_type: WebhookContentTypeSchema,
  'is_active?': 'boolean',
  'enable_ssl?': 'boolean',
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'owner?': type(BasicUserSchema).or('null'),
  'project_id?': 'number.integer | null',
  'organization?': 'number.integer | null',
  'events?': type(EventsEnumSchema).array(),
  'last_status?': 'number.integer',
  'last_delivery_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type WebhookRead = typeof WebhookReadSchema.infer

export const PaginatedWebhookReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(WebhookReadSchema).array(),
})

export type PaginatedWebhookReadList = typeof PaginatedWebhookReadListSchema.infer

export const PasswordChangeRequestSchema = type({
  old_password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  new_password1: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  new_password2: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
})

export type PasswordChangeRequest = typeof PasswordChangeRequestSchema.infer

export const PasswordResetConfirmRequestSchema = type({
  new_password1: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  new_password2: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  uid: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Serializer for confirming a password reset attempt.')

export type PasswordResetConfirmRequest = typeof PasswordResetConfirmRequestSchema.infer

export const PasswordResetSerializerExRequestSchema = type({
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Serializer for requesting a password reset e-mail.')

export type PasswordResetSerializerExRequest = typeof PasswordResetSerializerExRequestSchema.infer

export const PatchedAccessTokenWriteRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe("A free-form name for the token. Doesn't have to be unique"),
  'expiry_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
    ),
  'read_only?': 'boolean',
})

export type PatchedAccessTokenWriteRequest = typeof PatchedAccessTokenWriteRequestSchema.infer

export const PatchedAnnotationGuideWriteRequestSchema = type({
  'task_id?': 'number.integer | null',
  'project_id?': 'number.integer | null',
  'markdown?': 'string',
})

export type PatchedAnnotationGuideWriteRequest =
  typeof PatchedAnnotationGuideWriteRequestSchema.infer

export const PatchedCloudStorageWriteRequestSchema = type({
  'provider_type?': ProviderTypeEnumSchema,
  'resource?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
  'display_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
  'owner?': BasicUserRequestSchema,
  'credentials_type?': CredentialsTypeEnumSchema,
  'session_token?': type('string').narrow(
    (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
  ),
  'account_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
  ),
  'key?': type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
  'secret_key?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'connection_string?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'key_file?': 'File',
  'specific_attributes?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'description?': 'string',
  'manifests?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  ).array(),
})

export type PatchedCloudStorageWriteRequest = typeof PatchedCloudStorageWriteRequestSchema.infer

export const PatchedCommentWriteRequestSchema = type({
  'message?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type PatchedCommentWriteRequest = typeof PatchedCommentWriteRequestSchema.infer

export const PatchedConsensusSettingsRequestSchema = type({
  'iou_threshold?': type('number >= 0 & number <= 1').describe(
    'Pairwise annotation matching IoU threshold',
  ),
})

export type PatchedConsensusSettingsRequest = typeof PatchedConsensusSettingsRequestSchema.infer

export const PatchedDataMetaWriteRequestSchema = type({
  'deleted_frames?': 'number.integer >= 0[]',
  'cloud_storage_id?': 'number.integer | null',
})

export type PatchedDataMetaWriteRequest = typeof PatchedDataMetaWriteRequestSchema.infer

export const PatchedIssueWriteRequestSchema = type({
  'position?': 'number[]',
  'assignee?': 'number.integer | null',
  'resolved?': 'boolean',
})

export type PatchedIssueWriteRequest = typeof PatchedIssueWriteRequestSchema.infer

export const PatchedJobDataMetaWriteRequestSchema = type({
  'deleted_frames?': 'number.integer >= 0[]',
})

export type PatchedJobDataMetaWriteRequest = typeof PatchedJobDataMetaWriteRequestSchema.infer

export const PatchedJobValidationLayoutWriteRequestSchema = type({
  'frame_selection_method?': FrameSelectionMethodSchema.describe(
    'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
  ),
  'honeypot_real_frames?': type('number.integer >= 0[]').describe(
    'The list of frame ids. Applicable only to the "manual" frame selection method\n',
  ),
})

export type PatchedJobValidationLayoutWriteRequest =
  typeof PatchedJobValidationLayoutWriteRequestSchema.infer

export const PatchedJobWriteRequestSchema = type({
  'assignee?': 'number.integer | null',
  'stage?': JobStageSchema,
  'state?': OperationStatusSchema,
})

export type PatchedJobWriteRequest = typeof PatchedJobWriteRequestSchema.infer

export const SublabelRequestSchema = type({
  'id?': 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'color?': type('string').describe(
    'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
  ),
  'attributes?': type(AttributeRequestSchema)
    .array()
    .describe(
      'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    ),
  'type?': LabelTypeSchema.describe(
    'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  ),
  'has_parent?': 'boolean',
})

export type SublabelRequest = typeof SublabelRequestSchema.infer

export const PatchedLabelRequestSchema = type({
  'id?': 'number.integer',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'color?': type('string').describe(
    'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
  ),
  'attributes?': type(AttributeRequestSchema)
    .array()
    .describe(
      'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    ),
  'deleted?': type('boolean').describe(
    'Delete the label. Only applicable in the PATCH methods of a project or a task.',
  ),
  'type?': LabelTypeSchema.describe(
    'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  ),
  'svg?': 'string',
  'sublabels?': type(SublabelRequestSchema).array(),
})

export type PatchedLabelRequest = typeof PatchedLabelRequestSchema.infer

export const PatchedLabeledDataRequestSchema = type({
  'version?': 'number.integer',
  'tags?': type(LabeledImageRequestSchema).array(),
  'shapes?': type(LabeledShapeRequestSchema).array(),
  'tracks?': type(LabeledTrackRequestSchema).array(),
  'intervals?': type(LabeledIntervalRequestSchema).array(),
})

export type PatchedLabeledDataRequest = typeof PatchedLabeledDataRequestSchema.infer

export const PatchedMembershipWriteRequestSchema = type({ 'role?': RoleEnumSchema })

export type PatchedMembershipWriteRequest = typeof PatchedMembershipWriteRequestSchema.infer

export const PatchedOrganizationWriteRequestSchema = type({
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'description?': 'string',
  'contact?': 'unknown',
})

export type PatchedOrganizationWriteRequest = typeof PatchedOrganizationWriteRequestSchema.infer

export const StorageRequestSchema = type({
  'location?': LocationEnumSchema,
  'cloud_storage_id?': 'number.integer | null',
})

export type StorageRequest = typeof StorageRequestSchema.infer

export const PatchedProjectWriteRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'labels?': type(PatchedLabelRequestSchema).array(),
  'owner_id?': 'number.integer | null',
  'assignee_id?': 'number.integer | null',
  'bug_tracker?': type('string').narrow(
    (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
  ),
  'target_storage?': StorageRequestSchema,
  'source_storage?': StorageRequestSchema,
  'organization_id?': 'number.integer | null',
})

export type PatchedProjectWriteRequest = typeof PatchedProjectWriteRequestSchema.infer

export const ThresholdPolicyPointRequestSchema = type({
  x: type('number >= 0').describe('Finite GT shape area in px², strictly greater than zero.'),
  y: 'number >= 0 & number <= 1',
})

export type ThresholdPolicyPointRequest = typeof ThresholdPolicyPointRequestSchema.infer

export const SimilarityThresholdPolicyRequestSchema = type({
  'type?': SimilarityThresholdPolicyTypeEnumSchema.describe(
    'Threshold type. Omitted type is accepted as IoU for compatibility; responses always include it.\n\n* `iou` - iou',
  ),
  mode: SimilarityThresholdPolicyModeEnumSchema,
  'value?': 'number >= 0 & number <= 1',
  'input?': InputEnumSchema,
  'extrapolation?': ExtrapolationEnumSchema,
  'points?': type(ThresholdPolicyPointRequestSchema)
    .array()
    .describe('Required in linear mode: 2-200 points sorted by unique positive GT area.'),
}).describe(
  'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
)

export type SimilarityThresholdPolicyRequest = typeof SimilarityThresholdPolicyRequestSchema.infer

export const PatchedQualityRequirementRequestSchema = type({
  'settings_id?': 'number.integer',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'sort_order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filter?': 'string',
  'enabled?': 'boolean',
  'annotation_type?': type(
    type(type(AnnotationTypeEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  ).or('null'),
  'metric?': type(type(QualityTargetMetricSchema).or(NullEnumSchema))
    .or('null')
    .describe(
      'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    ),
  'required_score?': type('number >= 0 & number <= 1 | null').describe(
    'Defines the minimal quality requirements in terms of the selected target metric.',
  ),
  'parent_requirement?': type('number.integer | null').describe(
    'The parent requirement. Child requirements inherit comparison settings from it.',
  ),
  'similarity_metric?': type(
    type(type(SimilarityMetricEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  )
    .or('null')
    .describe(
      "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    ),
  'iou_threshold?': type(
    type('number >= 0 & number <= 1').or(SimilarityThresholdPolicyRequestSchema),
  )
    .or('null')
    .describe(
      "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    ),
  'oks_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
  ),
  'boundary_f_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
  ),
  'boundary_f_tolerance?': type('number >= 0 | null').describe(
    "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
  ),
  'point_size?': type('number >= 0 & number <= 1 | null').describe(
    'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
  ),
  'point_size_base?': type(
    type(type(QualityPointSizeBaseSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  )
    .or('null')
    .describe(
      'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    ),
  'line_thickness?': type('number >= 0 & number <= 1 | null').describe(
    "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
  ),
  'match_orientation?': type('boolean | null').describe(
    'Enables or disables polyline orientation comparison',
  ),
  'line_orientation_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
  ),
  'match_groups?': type('boolean | null').describe(
    'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
  ),
  'group_match_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
  ),
  'check_covered_annotations?': type('boolean | null').describe(
    'Check for partially-covered annotations, useful in segmentation tasks\n',
  ),
  'object_visibility_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
  ),
  'panoptic_comparison?': type('boolean | null').describe(
    'Use only the visible part of the masks and polygons in comparisons\n',
  ),
  'attribute_comparison?': type(AttributeComparisonRequestSchema)
    .or('null')
    .describe(
      'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    ),
})

export type PatchedQualityRequirementRequest = typeof PatchedQualityRequirementRequestSchema.infer

export const QualityRequirementListItemRequestSchema = type({
  'settings_id?': 'number.integer',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'sort_order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filter?': 'string',
  'enabled?': 'boolean',
  'annotation_type?': type(
    type(type(AnnotationTypeEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  ).or('null'),
  'metric?': type(type(QualityTargetMetricSchema).or(NullEnumSchema))
    .or('null')
    .describe(
      'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    ),
  'required_score?': type('number >= 0 & number <= 1 | null').describe(
    'Defines the minimal quality requirements in terms of the selected target metric.',
  ),
  'parent_requirement?': type('number.integer | null').describe(
    'The parent requirement. Child requirements inherit comparison settings from it.',
  ),
  'similarity_metric?': type(
    type(type(SimilarityMetricEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  )
    .or('null')
    .describe(
      "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    ),
  'iou_threshold?': type(
    type('number >= 0 & number <= 1').or(SimilarityThresholdPolicyRequestSchema),
  )
    .or('null')
    .describe(
      "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    ),
  'oks_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
  ),
  'boundary_f_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
  ),
  'boundary_f_tolerance?': type('number >= 0 | null').describe(
    "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
  ),
  'point_size?': type('number >= 0 & number <= 1 | null').describe(
    'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
  ),
  'point_size_base?': type(
    type(type(QualityPointSizeBaseSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  )
    .or('null')
    .describe(
      'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    ),
  'line_thickness?': type('number >= 0 & number <= 1 | null').describe(
    "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
  ),
  'match_orientation?': type('boolean | null').describe(
    'Enables or disables polyline orientation comparison',
  ),
  'line_orientation_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
  ),
  'match_groups?': type('boolean | null').describe(
    'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
  ),
  'group_match_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
  ),
  'check_covered_annotations?': type('boolean | null').describe(
    'Check for partially-covered annotations, useful in segmentation tasks\n',
  ),
  'object_visibility_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
  ),
  'panoptic_comparison?': type('boolean | null').describe(
    'Use only the visible part of the masks and polygons in comparisons\n',
  ),
  'attribute_comparison?': type(AttributeComparisonRequestSchema)
    .or('null')
    .describe(
      'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    ),
})

export type QualityRequirementListItemRequest = typeof QualityRequirementListItemRequestSchema.infer

export const PatchedQualitySettingsRequestSchema = type({
  'job_filter?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    ),
  'inherit?': type('boolean').describe(
    'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
  ),
  'max_validations_per_job?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
  ),
  'requirements?': type(QualityRequirementListItemRequestSchema).array(),
})

export type PatchedQualitySettingsRequest = typeof PatchedQualitySettingsRequestSchema.infer

export const PatchedTaskValidationLayoutWriteRequestSchema = type({
  'disabled_frames?': type('number.integer >= 0[]').describe(
    'The list of frame ids to be excluded from validation\n',
  ),
  'frame_selection_method?': FrameSelectionMethodSchema.describe(
    'The method to use for frame selection of new real frames for honeypots in the task\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
  ),
  'honeypot_real_frames?': type('number.integer >= 0[]').describe(
    'The list of frame ids. Applicable only to the "manual" frame selection method\n',
  ),
})

export type PatchedTaskValidationLayoutWriteRequest =
  typeof PatchedTaskValidationLayoutWriteRequestSchema.infer

export const PatchedTaskWriteRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'project_id?': 'number.integer | null',
  'owner_id?': 'number.integer | null',
  'assignee_id?': 'number.integer | null',
  'bug_tracker?': type('string').narrow(
    (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
  ),
  'labels?': type(PatchedLabelRequestSchema).array(),
  'subset?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'target_storage?': StorageRequestSchema,
  'source_storage?': StorageRequestSchema,
  'organization_id?': 'number.integer | null',
})

export type PatchedTaskWriteRequest = typeof PatchedTaskWriteRequestSchema.infer

export const PatchedUserGrowthDataRequestSchema = type({
  'github_prompt_shown?': 'boolean',
  'github_prompt_support_clicked?': 'boolean',
  'promotion_notifications_allowed?': 'boolean',
})

export type PatchedUserGrowthDataRequest = typeof PatchedUserGrowthDataRequestSchema.infer

export const PatchedUserRequestSchema = type({
  'username?': type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'groups?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'is_staff?': type('boolean').describe(
    'Designates whether the user can log into this admin site.',
  ),
  'is_superuser?': type('boolean').describe(
    'Designates that this user has all permissions without explicitly assigning them.',
  ),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'cvat_usage_reason?': type(CvatUsageReasonEnumSchema)
    .or(BlankEnumSchema)
    .describe(
      'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
    ),
  'primary_role?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('A predefined role code or custom role text.'),
  'planned_activities?': type(type(PlannedActivitiesEnumSchema).array())
    .and(type('unknown[] <= 6'))
    .describe('Predefined activity codes selected by the user.'),
  'data_types?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).array(),
  )
    .and(type('unknown[] <= 6'))
    .describe('Predefined data type codes and optionally one custom value.'),
  'discovery_source?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('A predefined discovery source code or custom text.'),
})

export type PatchedUserRequest = typeof PatchedUserRequestSchema.infer

export const PatchedWebhookWriteRequestSchema = type({
  'target_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'content_type?': WebhookContentTypeSchema,
  'secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'is_active?': 'boolean',
  'enable_ssl?': 'boolean',
  'events?': type(EventsEnumSchema).array(),
})

export type PatchedWebhookWriteRequest = typeof PatchedWebhookWriteRequestSchema.infer

export const PluginsSchema = type({ ANALYTICS: 'boolean', MODELS: 'boolean' })

export type Plugins = typeof PluginsSchema.infer

export const ProjectFileRequestSchema = type({ project_file: 'File' })

export type ProjectFileRequest = typeof ProjectFileRequestSchema.infer

export const ProjectWriteRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'labels?': type(PatchedLabelRequestSchema).array(),
  'owner_id?': 'number.integer | null',
  'assignee_id?': 'number.integer | null',
  'bug_tracker?': type('string').narrow(
    (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
  ),
  'target_storage?': StorageRequestSchema,
  'source_storage?': StorageRequestSchema,
})

export type ProjectWriteRequest = typeof ProjectWriteRequestSchema.infer

export const QualityReportConfusionMatrixAxesSchema = type({ cols: 'string', rows: 'string' })

export type QualityReportConfusionMatrixAxes = typeof QualityReportConfusionMatrixAxesSchema.infer

export const QualityReportTargetMetricSummaryMetricEnumSchema = type(
  "'accuracy' | 'precision' | 'recall' | 'jaccard_index' | 'dice'",
).describe(
  '* `accuracy` - accuracy\n* `precision` - precision\n* `recall` - recall\n* `jaccard_index` - jaccard_index\n* `dice` - dice',
)

export type QualityReportTargetMetricSummaryMetricEnum =
  typeof QualityReportTargetMetricSummaryMetricEnumSchema.infer

export const QualityReportTargetMetricValuesSchema = type({
  micro: 'number | null',
  mean: 'number | null',
  label: 'number | null',
})

export type QualityReportTargetMetricValues = typeof QualityReportTargetMetricValuesSchema.infer

export const QualityReportTargetMetricSummarySchema = type({
  metric: QualityReportTargetMetricSummaryMetricEnumSchema,
  aggregation: AggregationEnumSchema,
  values: QualityReportTargetMetricValuesSchema,
  worst_labels: 'string[]',
})

export type QualityReportTargetMetricSummary = typeof QualityReportTargetMetricSummarySchema.infer

export const QualityReportConfusionMatrixSchema = type({
  labels: 'string[]',
  rows: 'number.integer[][]',
  axes: QualityReportConfusionMatrixAxesSchema,
  precision: 'number[] | null',
  recall: 'number[] | null',
  accuracy: 'number[] | null',
  jaccard_index: 'number[] | null',
  dice: 'number[] | null',
  target_metric_summary: QualityReportTargetMetricSummarySchema,
})

export type QualityReportConfusionMatrix = typeof QualityReportConfusionMatrixSchema.infer

export const QualityReportCreateRequestSchema = type({
  'task_id?': 'number.integer',
  'project_id?': 'number.integer',
})

export type QualityReportCreateRequest = typeof QualityReportCreateRequestSchema.infer

export const QualityRequirementSchema = type({
  'id?': 'number.integer',
  'settings_id?': 'number.integer',
  'task_id?': 'number.integer | null',
  'project_id?': 'number.integer | null',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'is_base?': 'boolean',
  'sort_order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filter?': 'string',
  'enabled?': 'boolean',
  'annotation_type?': type(
    type(type(AnnotationTypeEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  ).or('null'),
  'metric?': type(type(QualityTargetMetricSchema).or(NullEnumSchema))
    .or('null')
    .describe(
      'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    ),
  'required_score?': type('number >= 0 & number <= 1 | null').describe(
    'Defines the minimal quality requirements in terms of the selected target metric.',
  ),
  'parent_requirement?': type('number.integer | null').describe(
    'The parent requirement. Child requirements inherit comparison settings from it.',
  ),
  'effective?': type({}),
  'similarity_metric?': type(
    type(type(SimilarityMetricEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  )
    .or('null')
    .describe(
      "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    ),
  'iou_threshold?': type(type('number >= 0 & number <= 1').or(SimilarityThresholdPolicySchema))
    .or('null')
    .describe(
      "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    ),
  'oks_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
  ),
  'boundary_f_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
  ),
  'boundary_f_tolerance?': type('number >= 0 | null').describe(
    "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
  ),
  'point_size?': type('number >= 0 & number <= 1 | null').describe(
    'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
  ),
  'point_size_base?': type(
    type(type(QualityPointSizeBaseSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  )
    .or('null')
    .describe(
      'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    ),
  'line_thickness?': type('number >= 0 & number <= 1 | null').describe(
    "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
  ),
  'match_orientation?': type('boolean | null').describe(
    'Enables or disables polyline orientation comparison',
  ),
  'line_orientation_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
  ),
  'match_groups?': type('boolean | null').describe(
    'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
  ),
  'group_match_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
  ),
  'check_covered_annotations?': type('boolean | null').describe(
    'Check for partially-covered annotations, useful in segmentation tasks\n',
  ),
  'object_visibility_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
  ),
  'panoptic_comparison?': type('boolean | null').describe(
    'Use only the visible part of the masks and polygons in comparisons\n',
  ),
  'attribute_comparison?': type(AttributeComparisonSchema)
    .or('null')
    .describe(
      'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    ),
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type QualityRequirement = typeof QualityRequirementSchema.infer

export const QualityRequirementBulkCreateNodeRequestSchema = scope({
  AnnotationTypeEnumSchema: AnnotationTypeEnumSchema,
  BlankEnumSchema: BlankEnumSchema,
  NullEnumSchema: NullEnumSchema,
  QualityTargetMetricSchema: QualityTargetMetricSchema,
  SimilarityMetricEnumSchema: SimilarityMetricEnumSchema,
  SimilarityThresholdPolicyRequestSchema: SimilarityThresholdPolicyRequestSchema,
  QualityPointSizeBaseSchema: QualityPointSizeBaseSchema,
  AttributeComparisonRequestSchema: AttributeComparisonRequestSchema,
  QualityRequirementBulkCreateNodeRequestSchema: {
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
    'sort_order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'filter?': 'string',
    'enabled?': 'boolean',
    'annotation_type?': 'AnnotationTypeEnumSchema | BlankEnumSchema | NullEnumSchema | null',
    'metric?': [
      'QualityTargetMetricSchema | NullEnumSchema | null',
      '@',
      'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    ],
    'required_score?': [
      'number >= 0 & number <= 1 | null',
      '@',
      'Defines the minimal quality requirements in terms of the selected target metric.',
    ],
    'parent_requirement?': [
      'number.integer | null',
      '@',
      'Required for root requirements and forbidden for nested requirements. Must identify an existing requirement from the selected quality settings.',
    ],
    'similarity_metric?': [
      'SimilarityMetricEnumSchema | BlankEnumSchema | NullEnumSchema | null',
      '@',
      "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    ],
    'iou_threshold?': [
      'number >= 0 & number <= 1 | SimilarityThresholdPolicyRequestSchema | null',
      '@',
      "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    ],
    'oks_threshold?': [
      'number >= 0 & number <= 1 | null',
      '@',
      "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    ],
    'boundary_f_threshold?': [
      'number >= 0 & number <= 1 | null',
      '@',
      "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    ],
    'boundary_f_tolerance?': [
      'number >= 0 | null',
      '@',
      "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    ],
    'point_size?': [
      'number >= 0 & number <= 1 | null',
      '@',
      'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    ],
    'point_size_base?': [
      'QualityPointSizeBaseSchema | BlankEnumSchema | NullEnumSchema | null',
      '@',
      'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    ],
    'line_thickness?': [
      'number >= 0 & number <= 1 | null',
      '@',
      "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    ],
    'match_orientation?': [
      'boolean | null',
      '@',
      'Enables or disables polyline orientation comparison',
    ],
    'line_orientation_threshold?': [
      'number >= 0 & number <= 1 | null',
      '@',
      "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    ],
    'match_groups?': [
      'boolean | null',
      '@',
      'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    ],
    'group_match_threshold?': [
      'number >= 0 & number <= 1 | null',
      '@',
      "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    ],
    'check_covered_annotations?': [
      'boolean | null',
      '@',
      'Check for partially-covered annotations, useful in segmentation tasks\n',
    ],
    'object_visibility_threshold?': [
      'number >= 0 & number <= 1 | null',
      '@',
      "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    ],
    'panoptic_comparison?': [
      'boolean | null',
      '@',
      'Use only the visible part of the masks and polygons in comparisons\n',
    ],
    'attribute_comparison?': [
      'AttributeComparisonRequestSchema | null',
      '@',
      'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    ],
    'children?': [
      'QualityRequirementBulkCreateNodeRequestSchema[]',
      '@',
      'Nested requirements to create. Their parent is determined by their position in the hierarchy.',
    ],
  },
}).export().QualityRequirementBulkCreateNodeRequestSchema

export type QualityRequirementBulkCreateNodeRequest =
  typeof QualityRequirementBulkCreateNodeRequestSchema.infer

export const QualityRequirementBulkCreateRequestSchema = type({
  settings_id: 'number.integer',
  requirements: type(QualityRequirementBulkCreateNodeRequestSchema).array(),
})

export type QualityRequirementBulkCreateRequest =
  typeof QualityRequirementBulkCreateRequestSchema.infer

export const QualityRequirementRequestSchema = type({
  'settings_id?': 'number.integer',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'sort_order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filter?': 'string',
  'enabled?': 'boolean',
  'annotation_type?': type(
    type(type(AnnotationTypeEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  ).or('null'),
  'metric?': type(type(QualityTargetMetricSchema).or(NullEnumSchema))
    .or('null')
    .describe(
      'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    ),
  'required_score?': type('number >= 0 & number <= 1 | null').describe(
    'Defines the minimal quality requirements in terms of the selected target metric.',
  ),
  'parent_requirement?': type('number.integer | null').describe(
    'The parent requirement. Child requirements inherit comparison settings from it.',
  ),
  'similarity_metric?': type(
    type(type(SimilarityMetricEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  )
    .or('null')
    .describe(
      "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    ),
  'iou_threshold?': type(
    type('number >= 0 & number <= 1').or(SimilarityThresholdPolicyRequestSchema),
  )
    .or('null')
    .describe(
      "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    ),
  'oks_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
  ),
  'boundary_f_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
  ),
  'boundary_f_tolerance?': type('number >= 0 | null').describe(
    "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
  ),
  'point_size?': type('number >= 0 & number <= 1 | null').describe(
    'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
  ),
  'point_size_base?': type(
    type(type(QualityPointSizeBaseSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  )
    .or('null')
    .describe(
      'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    ),
  'line_thickness?': type('number >= 0 & number <= 1 | null').describe(
    "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
  ),
  'match_orientation?': type('boolean | null').describe(
    'Enables or disables polyline orientation comparison',
  ),
  'line_orientation_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
  ),
  'match_groups?': type('boolean | null').describe(
    'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
  ),
  'group_match_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
  ),
  'check_covered_annotations?': type('boolean | null').describe(
    'Check for partially-covered annotations, useful in segmentation tasks\n',
  ),
  'object_visibility_threshold?': type('number >= 0 & number <= 1 | null').describe(
    "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
  ),
  'panoptic_comparison?': type('boolean | null').describe(
    'Use only the visible part of the masks and polygons in comparisons\n',
  ),
  'attribute_comparison?': type(AttributeComparisonRequestSchema)
    .or('null')
    .describe(
      'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    ),
})

export type QualityRequirementRequest = typeof QualityRequirementRequestSchema.infer

export const QualitySettingsRequestSchema = type({
  'job_filter?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    ),
  'inherit?': type('boolean').describe(
    'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
  ),
  'max_validations_per_job?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
  ),
  'requirements?': type(QualityRequirementListItemRequestSchema).array(),
})

export type QualitySettingsRequest = typeof QualitySettingsRequestSchema.infer

export const RegisterSerializerExSchema = type({
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'email_verification_required?': 'boolean',
  'key?': 'string | null',
})

export type RegisterSerializerEx = typeof RegisterSerializerExSchema.infer

export const RegisterSerializerExRequestSchema = type({
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'email?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  password1: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  password2: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'first_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
})

export type RegisterSerializerExRequest = typeof RegisterSerializerExRequestSchema.infer

export const RestAuthDetailSchema = type({ 'detail?': 'string' })

export type RestAuthDetail = typeof RestAuthDetailSchema.infer

export const RqStatusStateEnumSchema = type(
  "'Queued' | 'Started' | 'Finished' | 'Failed'",
).describe(
  '* `Queued` - Queued\n* `Started` - Started\n* `Finished` - Finished\n* `Failed` - Failed',
)

export type RqStatusStateEnum = typeof RqStatusStateEnumSchema.infer

export const RqStatusSchema = type({
  state: RqStatusStateEnumSchema,
  'message?': 'string',
  'progress?': 'number <= 100',
})

export type RqStatus = typeof RqStatusSchema.infer

export const TaskFileRequestSchema = type({ task_file: 'File' })

export type TaskFileRequest = typeof TaskFileRequestSchema.infer

export const TaskValidationLayoutReadSchema = type({
  'mode?': type(type(ValidationModeSchema).or(NullEnumSchema)).or('null'),
  'frames_per_job_count?': 'number.integer | null',
  'validation_frames?': type('number.integer >= 0[]').describe(
    'The list of frame ids to be used for validation\n',
  ),
  'disabled_frames?': type('number.integer >= 0[]').describe(
    'The list of frame ids excluded from validation\n',
  ),
  'honeypot_count?': 'number.integer >= 0',
  'honeypot_frames?': type('number.integer >= 0[]').describe(
    'The list of frame ids for all honeypots in the task\n',
  ),
  'honeypot_real_frames?': type('number.integer >= 0[]').describe(
    'The list of real (validation) frame ids for all honeypots in the task\n',
  ),
})

export type TaskValidationLayoutRead = typeof TaskValidationLayoutReadSchema.infer

export const TaskWriteRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'project_id?': 'number.integer | null',
  'owner_id?': 'number.integer | null',
  'assignee_id?': 'number.integer | null',
  'bug_tracker?': type('string').narrow(
    (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
  ),
  'overlap?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'segment_size?': 'number.integer >= 0 & number.integer <= 2147483647',
  'labels?': type(PatchedLabelRequestSchema).array(),
  'subset?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'target_storage?': StorageRequestSchema,
  'source_storage?': StorageRequestSchema,
  'initial_replicas?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The number of replica jobs for each annotation job. Configured at task creation',
  ),
  'consensus_replicas?': type('number.integer >= 0').describe(
    "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
  ),
})

export type TaskWriteRequest = typeof TaskWriteRequestSchema.infer

export const TokenSchema = type({
  key: type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
}).describe('Serializer for Token model.')

export type Token = typeof TokenSchema.infer

export const WebhookWriteRequestSchema = type({
  target_url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  type: WebhookTypeSchema,
  'content_type?': WebhookContentTypeSchema,
  'secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'is_active?': 'boolean',
  'enable_ssl?': 'boolean',
  'project_id?': 'number.integer | null',
  events: type(EventsEnumSchema).array(),
})

export type WebhookWriteRequest = typeof WebhookWriteRequestSchema.infer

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
  form: {
    '~standard': type({
      guide_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      file: 'File',
    })['~standard'],
  },
  response: { '~standard': AssetReadSchema['~standard'] },
})

export const getApiAssetsUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string.uuid' })['~standard'] },
})

export const deleteApiAssetsUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string.uuid' })['~standard'] },
})

export const getApiAuthAccessTokensHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'name?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'read_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedAccessTokenReadListSchema['~standard'] },
})

export const postApiAuthAccessTokensHandler = defineHandler({
  json: { '~standard': AccessTokenWriteRequestSchema['~standard'] },
  response: { '~standard': AccessTokenReadSchema['~standard'] },
})

export const getApiAuthAccessTokensIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AccessTokenReadSchema['~standard'] },
})

export const deleteApiAuthAccessTokensIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiAuthAccessTokensIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedAccessTokenWriteRequestSchema['~standard'] },
  response: { '~standard': AccessTokenReadSchema['~standard'] },
})

export const getApiAuthAccessTokensSelfHandler = defineHandler({
  response: { '~standard': AccessTokenReadSchema['~standard'] },
})

export const postApiAuthLoginHandler = defineHandler({
  json: { '~standard': LoginSerializerExRequestSchema['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const postApiAuthLogoutHandler = defineHandler({
  response: { '~standard': RestAuthDetailSchema['~standard'] },
})

export const postApiAuthPasswordChangeHandler = defineHandler({
  json: { '~standard': PasswordChangeRequestSchema['~standard'] },
  response: { '~standard': RestAuthDetailSchema['~standard'] },
})

export const postApiAuthPasswordResetHandler = defineHandler({
  json: { '~standard': PasswordResetSerializerExRequestSchema['~standard'] },
  response: { '~standard': RestAuthDetailSchema['~standard'] },
})

export const postApiAuthPasswordResetConfirmHandler = defineHandler({
  json: { '~standard': PasswordResetConfirmRequestSchema['~standard'] },
  response: { '~standard': RestAuthDetailSchema['~standard'] },
})

export const postApiAuthRegisterHandler = defineHandler({
  json: { '~standard': RegisterSerializerExRequestSchema['~standard'] },
  response: { '~standard': RegisterSerializerExSchema['~standard'] },
})

export const getApiAuthRulesHandler = defineHandler({})

export const getApiCloudstoragesHandler = defineHandler({
  query: {
    '~standard': type({
      'credentials_type?':
        "'KEY_SECRET_KEY_PAIR' | 'ACCOUNT_NAME_TOKEN_PAIR' | 'KEY_FILE_PATH' | 'ANONYMOUS_ACCESS' | 'CONNECTION_STRING'",
      'filter?': 'string',
      'name?': 'string',
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'owner?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider_type?': "'AWS_S3_BUCKET' | 'AZURE_CONTAINER' | 'GOOGLE_CLOUD_STORAGE'",
      'resource?': 'string',
      'search?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedCloudStorageReadListSchema['~standard'] },
})

export const postApiCloudstoragesHandler = defineHandler({
  query: {
    '~standard': type({
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      provider_type: ProviderTypeEnumSchema,
      resource: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
      display_name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      'owner?': BasicUserRequestSchema,
      credentials_type: CredentialsTypeEnumSchema,
      'session_token?': type('string').narrow(
        (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
      ),
      'account_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
      ),
      'key?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'secret_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'connection_string?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'key_file?': 'File',
      'specific_attributes?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'description?': 'string',
      'manifests?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': CloudStorageWriteRequestSchema['~standard'] },
  response: { '~standard': CloudStorageReadSchema['~standard'] },
})

export const getApiCloudstoragesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CloudStorageReadSchema['~standard'] },
})

export const deleteApiCloudstoragesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiCloudstoragesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'provider_type?': ProviderTypeEnumSchema,
      'resource?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
      'display_name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      'owner?': BasicUserRequestSchema,
      'credentials_type?': CredentialsTypeEnumSchema,
      'session_token?': type('string').narrow(
        (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
      ),
      'account_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
      ),
      'key?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'secret_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'connection_string?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'key_file?': 'File',
      'specific_attributes?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'description?': 'string',
      'manifests?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': PatchedCloudStorageWriteRequestSchema['~standard'] },
  response: { '~standard': CloudStorageReadSchema['~standard'] },
})

export const getApiCloudstoragesIdActionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiCloudstoragesIdContentV2Handler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'manifest_path?': 'string',
      'next_token?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'prefix?': 'string',
    })['~standard'],
  },
  response: { '~standard': CloudStorageContentSchema['~standard'] },
})

export const getApiCloudstoragesIdPreviewHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiCloudstoragesIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type("'AVAILABLE' | 'NOT_FOUND' | 'FORBIDDEN'")['~standard'] },
})

export const getApiCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'frame_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'issue_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'owner?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedCommentReadListSchema['~standard'] },
})

export const postApiCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  json: { '~standard': CommentWriteRequestSchema['~standard'] },
  response: { '~standard': CommentReadSchema['~standard'] },
})

export const getApiCommentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CommentReadSchema['~standard'] },
})

export const deleteApiCommentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiCommentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedCommentWriteRequestSchema['~standard'] },
  response: { '~standard': CommentReadSchema['~standard'] },
})

export const postApiConsensusMergesHandler = defineHandler({
  json: { '~standard': ConsensusMergeCreateRequestSchema['~standard'] },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const getApiConsensusSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedConsensusSettingsListSchema['~standard'] },
})

export const getApiConsensusSettingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConsensusSettingsSchema['~standard'] },
})

export const patchApiConsensusSettingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedConsensusSettingsRequestSchema['~standard'] },
  response: { '~standard': ConsensusSettingsSchema['~standard'] },
})

export const getApiEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'action?': "'download'",
      'filename?': 'string',
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query_id?': 'string',
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postApiEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  json: { '~standard': ClientEventsRequestSchema['~standard'] },
  response: { '~standard': ClientEventsSchema['~standard'] },
})

export const postApiEventsExportHandler = defineHandler({
  query: {
    '~standard': type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'location?': "'cloud_storage' | 'local'",
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const getApiGrowthHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedUserGrowthDataListSchema['~standard'] },
})

export const getApiGrowthIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': UserGrowthDataSchema['~standard'] },
})

export const patchApiGrowthIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PatchedUserGrowthDataRequestSchema['~standard'] },
  response: { '~standard': UserGrowthDataSchema['~standard'] },
})

export const postApiGuidesHandler = defineHandler({
  json: { '~standard': AnnotationGuideWriteRequestSchema['~standard'] },
  response: { '~standard': AnnotationGuideReadSchema['~standard'] },
})

export const getApiGuidesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AnnotationGuideReadSchema['~standard'] },
})

export const deleteApiGuidesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiGuidesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedAnnotationGuideWriteRequestSchema['~standard'] },
  response: { '~standard': AnnotationGuideReadSchema['~standard'] },
})

export const getApiInvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      'accepted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': 'string',
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'owner?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'sort?': 'string',
      'user_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedInvitationReadListSchema['~standard'] },
})

export const postApiInvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  json: { '~standard': InvitationWriteRequestSchema['~standard'] },
  response: { '~standard': InvitationReadSchema['~standard'] },
})

export const getApiInvitationsKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': InvitationReadSchema['~standard'] },
})

export const deleteApiInvitationsKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
})

export const postApiInvitationsKeyAcceptHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': AcceptInvitationReadSchema['~standard'] },
})

export const postApiInvitationsKeyDeclineHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
})

export const postApiInvitationsKeyResendHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
})

export const getApiIssuesHandler = defineHandler({
  query: {
    '~standard': type({
      'assignee?': 'string',
      'filter?': 'string',
      'frame_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'owner?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': 'string',
      'sort?': 'string',
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedIssueReadListSchema['~standard'] },
})

export const postApiIssuesHandler = defineHandler({
  query: {
    '~standard': type({
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  json: { '~standard': IssueWriteRequestSchema['~standard'] },
  response: { '~standard': IssueReadSchema['~standard'] },
})

export const getApiIssuesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IssueReadSchema['~standard'] },
})

export const deleteApiIssuesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiIssuesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedIssueWriteRequestSchema['~standard'] },
  response: { '~standard': IssueReadSchema['~standard'] },
})

export const getApiJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'assignee?': 'string',
      'dimension?': "'1d' | '2d' | '3d'",
      'filter?': 'string',
      'media_type?': "'image' | 'point_cloud' | 'audio'",
      'mode?': "'annotation' | 'interpolation'",
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parent_job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_name?': 'string',
      'search?': 'string',
      'sort?': 'string',
      'stage?': "'annotation' | 'validation' | 'acceptance'",
      'state?': "'new' | 'in progress' | 'completed' | 'rejected'",
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'task_name?': 'string',
      'type?': "'annotation' | 'ground_truth' | 'replica'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedJobReadListSchema['~standard'] },
})

export const postApiJobsHandler = defineHandler({
  json: { '~standard': JobWriteRequestSchema['~standard'] },
  response: { '~standard': JobReadSchema['~standard'] },
})

export const getApiJobsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': JobReadSchema['~standard'] },
})

export const deleteApiJobsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiJobsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedJobWriteRequestSchema['~standard'] },
  response: { '~standard': JobReadSchema['~standard'] },
})

export const getApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'action?': 'string',
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'format?': 'string',
      'location?': "'cloud_storage' | 'local'",
    })['~standard'],
  },
  response: { '~standard': LabeledDataSchema['~standard'] },
})

export const putApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'shapes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            type: ShapeTypeSchema,
            'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'z_order?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'rotation?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 360'),
            'points?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              ).array(),
            ),
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            'score?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 1'),
            'elements?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  type: ShapeTypeSchema,
                  'occluded?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'z_order?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  'rotation?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 360'),
                  'points?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    ).array(),
                  ),
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  label_id: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'group?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= 0'),
                    ).or('null'),
                  ),
                  'source?': type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  'score?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 1'),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'tracks?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            shapes: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  type: ShapeTypeSchema,
                  'occluded?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'z_order?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  'rotation?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 360'),
                  'points?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    ).array(),
                  ),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                }),
              ).array(),
            ),
            'elements?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  label_id: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'group?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= 0'),
                    ).or('null'),
                  ),
                  'source?': type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  shapes: type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        type: ShapeTypeSchema,
                        'occluded?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'outside?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'z_order?': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        'rotation?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          })
                          .to('number >= 0 & number <= 360'),
                        'points?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          ).array(),
                        ),
                        'attributes?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              spec_id: type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                              value: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                              ),
                            }),
                          ).array(),
                        ),
                        'id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            }),
                          ).or('null'),
                        ),
                        frame: type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      }),
                    ).array(),
                  ),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'intervals?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            'score?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 1'),
            start: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0')
              .describe('Must be within the task frame bounds.'),
            stop: type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              )
                .or('null')
                .describe('Exclusive interval end. May be one greater than the task stop frame.'),
            ),
          }),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': LabeledDataRequestSchema['~standard'] },
})

export const postApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'format?': 'string',
      'import_mode?': "'append' | 'replace'",
      'location?': "'cloud_storage' | 'local'",
      'use_default_location?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  form: { '~standard': AnnotationFileRequestSchema['~standard'] },
  json: { '~standard': AnnotationFileRequestSchema['~standard'] },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const deleteApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ action: "'create' | 'delete' | 'update'" })['~standard'] },
  form: {
    '~standard': type({
      'version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'shapes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            type: ShapeTypeSchema,
            'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'z_order?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'rotation?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 360'),
            'points?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              ).array(),
            ),
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            'score?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 1'),
            'elements?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  type: ShapeTypeSchema,
                  'occluded?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'z_order?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  'rotation?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 360'),
                  'points?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    ).array(),
                  ),
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  label_id: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'group?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= 0'),
                    ).or('null'),
                  ),
                  'source?': type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  'score?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 1'),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'tracks?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            shapes: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  type: ShapeTypeSchema,
                  'occluded?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'z_order?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  'rotation?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 360'),
                  'points?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    ).array(),
                  ),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                }),
              ).array(),
            ),
            'elements?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  label_id: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'group?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= 0'),
                    ).or('null'),
                  ),
                  'source?': type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  shapes: type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        type: ShapeTypeSchema,
                        'occluded?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'outside?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'z_order?': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        'rotation?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          })
                          .to('number >= 0 & number <= 360'),
                        'points?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          ).array(),
                        ),
                        'attributes?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              spec_id: type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                              value: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                              ),
                            }),
                          ).array(),
                        ),
                        'id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            }),
                          ).or('null'),
                        ),
                        frame: type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      }),
                    ).array(),
                  ),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'intervals?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            'score?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 1'),
            start: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0')
              .describe('Must be within the task frame bounds.'),
            stop: type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              )
                .or('null')
                .describe('Exclusive interval end. May be one greater than the task stop frame.'),
            ),
          }),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': PatchedLabeledDataRequestSchema['~standard'] },
})

export const getApiJobsIdDataHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'quality?': "'compressed' | 'original'",
      type: "'chunk' | 'context_image' | 'frame'",
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const getApiJobsIdDataMetaHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DataMetaReadSchema['~standard'] },
})

export const patchApiJobsIdDataMetaHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedJobDataMetaWriteRequestSchema['~standard'] },
  response: { '~standard': DataMetaReadSchema['~standard'] },
})

export const postApiJobsIdDatasetExportHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      format: 'string',
      'location?': "'cloud_storage' | 'local'",
      'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const getApiJobsIdPreviewHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'prefer?': 'string' })['~standard'] },
})

export const getApiJobsIdValidationLayoutHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': JobValidationLayoutReadSchema['~standard'] },
})

export const patchApiJobsIdValidationLayoutHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedJobValidationLayoutWriteRequestSchema['~standard'] },
  response: { '~standard': JobValidationLayoutReadSchema['~standard'] },
})

export const getApiLabelsHandler = defineHandler({
  query: {
    '~standard': type({
      'color?': 'string',
      'filter?': 'string',
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': 'string',
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parent?': 'string',
      'parent_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'sort?': 'string',
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?':
        "'any' | 'cuboid' | 'ellipse' | 'mask' | 'points' | 'polygon' | 'polyline' | 'rectangle' | 'skeleton' | 'interval' | 'tag'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedLabelListSchema['~standard'] },
})

export const getApiLabelsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': LabelSchema['~standard'] },
})

export const deleteApiLabelsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiLabelsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedLabelRequestSchema['~standard'] },
  response: { '~standard': LabelSchema['~standard'] },
})

export const getApiLambdaFunctionsHandler = defineHandler({})

export const getApiLambdaFunctionsFuncIdHandler = defineHandler({
  param: {
    '~standard': type({ func_id: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiLambdaFunctionsFuncIdHandler = defineHandler({
  param: {
    '~standard': type({ func_id: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) })['~standard'],
  },
  json: { '~standard': OnlineFunctionCallRequestSchema['~standard'] },
})

export const getApiLambdaRequestsHandler = defineHandler({
  response: { '~standard': type(FunctionCallSchema).array()['~standard'] },
})

export const postApiLambdaRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  json: { '~standard': FunctionCallRequestSchema['~standard'] },
  response: { '~standard': FunctionCallSchema['~standard'] },
})

export const getApiLambdaRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': FunctionCallSchema['~standard'] },
})

export const deleteApiLambdaRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiMembershipsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'role?': "'worker' | 'supervisor' | 'maintainer' | 'owner'",
      'search?': 'string',
      'sort?': 'string',
      'user?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedMembershipReadListSchema['~standard'] },
})

export const getApiMembershipsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': MembershipReadSchema['~standard'] },
})

export const deleteApiMembershipsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiMembershipsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedMembershipWriteRequestSchema['~standard'] },
  response: { '~standard': MembershipReadSchema['~standard'] },
})

export const getApiOrganizationsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'name?': 'string',
      'owner?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'slug?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedOrganizationReadListSchema['~standard'] },
})

export const postApiOrganizationsHandler = defineHandler({
  json: { '~standard': OrganizationWriteRequestSchema['~standard'] },
  response: { '~standard': OrganizationReadSchema['~standard'] },
})

export const getApiOrganizationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': OrganizationReadSchema['~standard'] },
})

export const deleteApiOrganizationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiOrganizationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedOrganizationWriteRequestSchema['~standard'] },
  response: { '~standard': OrganizationReadSchema['~standard'] },
})

export const getApiProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'assignee?': 'string',
      'filter?': 'string',
      'name?': 'string',
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'owner?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'sort?': 'string',
      'status?': "'annotation' | 'validation' | 'completed'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedProjectReadListSchema['~standard'] },
})

export const postApiProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  json: { '~standard': ProjectWriteRequestSchema['~standard'] },
  response: { '~standard': ProjectReadSchema['~standard'] },
})

export const getApiProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ProjectReadSchema['~standard'] },
})

export const deleteApiProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedProjectWriteRequestSchema['~standard'] },
  response: { '~standard': ProjectReadSchema['~standard'] },
})

export const postApiProjectsIdBackupExportHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'lightweight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'location?': "'cloud_storage' | 'local'",
    })['~standard'],
  },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const postApiProjectsIdDatasetIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'format?': 'string',
      'location?': "'cloud_storage' | 'local'",
    })['~standard'],
  },
  form: { '~standard': DatasetFileRequestSchema['~standard'] },
  json: { '~standard': DatasetFileRequestSchema['~standard'] },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const postApiProjectsIdDatasetExportHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      format: 'string',
      'location?': "'cloud_storage' | 'local'",
      'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const getApiProjectsIdPreviewHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'prefer?': 'string' })['~standard'] },
})

export const postApiProjectsBackupIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'location?': "'cloud_storage' | 'local'",
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  form: { '~standard': ProjectFileRequestSchema['~standard'] },
  json: { '~standard': ProjectFileRequestSchema['~standard'] },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const getApiQualityConflictsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'frame?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'report_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'severity?': "'error'",
      'sort?': 'string',
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?':
        "'missing_annotation' | 'extra_annotation' | 'mismatching_label' | 'mismatching_direction' | 'mismatching_attributes' | 'mismatching_groups' | 'covered_annotation'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedAnnotationConflictListSchema['~standard'] },
})

export const getApiQualityReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'include_legacy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parent_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
      'target?': "'job' | 'project' | 'task'",
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedQualityReportListSchema['~standard'] },
})

export const postApiQualityReportsHandler = defineHandler({
  query: { '~standard': type({ 'rq_id?': 'string' })['~standard'] },
  json: { '~standard': QualityReportCreateRequestSchema['~standard'] },
  response: { '~standard': type(QualityReportSchema).or(RqIdSchema)['~standard'] },
})

export const getApiQualityReportsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QualityReportSchema['~standard'] },
})

export const getApiQualityReportsIdConfusionHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const getApiQualityReportsIdConfusionMatrixHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'csv' | 'json'",
      requirement: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QualityReportConfusionMatrixSchema['~standard'] },
})

export const getApiQualityReportsIdDataHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'format?': "'json'" })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const getApiQualitySettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'inherit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parent_type?': "'project' | 'task'",
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedQualitySettingsListSchema['~standard'] },
})

export const getApiQualitySettingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QualitySettingsSchema['~standard'] },
})

export const putApiQualitySettingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': QualitySettingsRequestSchema['~standard'] },
  response: { '~standard': QualitySettingsSchema['~standard'] },
})

export const patchApiQualitySettingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedQualitySettingsRequestSchema['~standard'] },
  response: { '~standard': QualitySettingsSchema['~standard'] },
})

export const getApiQualitySettingsRequirementsHandler = defineHandler({
  query: {
    '~standard': type({
      'annotation_type?':
        "'tag' | 'rectangle' | 'skeleton' | 'skeleton_keypoint' | 'points' | 'polyline' | 'mask' | 'polygon' | 'ellipse'",
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': 'string',
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'settings_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedQualityRequirementListItemListSchema['~standard'] },
})

export const postApiQualitySettingsRequirementsHandler = defineHandler({
  json: { '~standard': QualityRequirementRequestSchema['~standard'] },
  response: { '~standard': QualityRequirementSchema['~standard'] },
})

export const getApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QualityRequirementSchema['~standard'] },
})

export const putApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': QualityRequirementRequestSchema['~standard'] },
  response: { '~standard': QualityRequirementSchema['~standard'] },
})

export const deleteApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedQualityRequirementRequestSchema['~standard'] },
  response: { '~standard': QualityRequirementSchema['~standard'] },
})

export const postApiQualitySettingsRequirementsBulkHandler = defineHandler({
  json: { '~standard': QualityRequirementBulkCreateRequestSchema['~standard'] },
  response: { '~standard': type(QualityRequirementSchema).array()['~standard'] },
})

export const getApiRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'action?': 'string',
      'filter?': 'string',
      'format?': 'string',
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
      'status?': "'queued' | 'started' | 'failed' | 'finished'",
      'subresource?': 'string',
      'target?': 'string',
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PaginatedRequestListSchema['~standard'] },
})

export const getApiRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RequestSchema['~standard'] },
})

export const postApiRequestsIdCancelHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiSchemaIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'lang?': type.enumerated(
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
      ),
      'scheme?': "'json' | 'yaml'",
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiServerAboutHandler = defineHandler({
  response: { '~standard': AboutSchema['~standard'] },
})

export const getApiServerAnnotationFormatsHandler = defineHandler({
  response: { '~standard': DatasetFormatsSchema['~standard'] },
})

export const getApiServerPluginsHandler = defineHandler({
  response: { '~standard': PluginsSchema['~standard'] },
})

export const getApiServerShareHandler = defineHandler({
  query: { '~standard': type({ 'directory?': 'string', 'search?': 'string' })['~standard'] },
  response: { '~standard': type(FileInfoSchema).array()['~standard'] },
})

export const getApiTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'assignee?': 'string',
      'dimension?': "'1d' | '2d' | '3d'",
      'filter?': 'string',
      'media_type?': "'image' | 'point_cloud' | 'audio'",
      'mode?': "'annotation' | 'interpolation'",
      'name?': 'string',
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'owner?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_name?': 'string',
      'search?': 'string',
      'sort?': 'string',
      'status?': "'annotation' | 'validation' | 'completed'",
      'subset?': 'string',
      'tracker_link?': 'string',
      'validation_mode?': "'gt' | 'gt_pool'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedTaskReadListSchema['~standard'] },
})

export const postApiTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  json: { '~standard': TaskWriteRequestSchema['~standard'] },
  response: { '~standard': TaskReadSchema['~standard'] },
})

export const getApiTasksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TaskReadSchema['~standard'] },
})

export const deleteApiTasksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiTasksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedTaskWriteRequestSchema['~standard'] },
  response: { '~standard': TaskReadSchema['~standard'] },
})

export const getApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': LabeledDataSchema['~standard'] },
})

export const putApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'shapes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            type: ShapeTypeSchema,
            'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'z_order?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'rotation?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 360'),
            'points?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              ).array(),
            ),
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            'score?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 1'),
            'elements?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  type: ShapeTypeSchema,
                  'occluded?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'z_order?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  'rotation?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 360'),
                  'points?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    ).array(),
                  ),
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  label_id: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'group?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= 0'),
                    ).or('null'),
                  ),
                  'source?': type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  'score?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 1'),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'tracks?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            shapes: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  type: ShapeTypeSchema,
                  'occluded?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'z_order?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  'rotation?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 360'),
                  'points?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    ).array(),
                  ),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                }),
              ).array(),
            ),
            'elements?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  label_id: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'group?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= 0'),
                    ).or('null'),
                  ),
                  'source?': type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  shapes: type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        type: ShapeTypeSchema,
                        'occluded?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'outside?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'z_order?': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        'rotation?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          })
                          .to('number >= 0 & number <= 360'),
                        'points?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          ).array(),
                        ),
                        'attributes?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              spec_id: type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                              value: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                              ),
                            }),
                          ).array(),
                        ),
                        'id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            }),
                          ).or('null'),
                        ),
                        frame: type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      }),
                    ).array(),
                  ),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'intervals?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            'score?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 1'),
            start: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0')
              .describe('Must be within the task frame bounds.'),
            stop: type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              )
                .or('null')
                .describe('Exclusive interval end. May be one greater than the task stop frame.'),
            ),
          }),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': LabeledDataRequestSchema['~standard'] },
})

export const postApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'format?': 'string',
      'import_mode?': "'append' | 'replace'",
      'location?': "'cloud_storage' | 'local'",
      'use_default_location?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  form: { '~standard': AnnotationFileRequestSchema['~standard'] },
  json: { '~standard': AnnotationFileRequestSchema['~standard'] },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const deleteApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ action: "'create' | 'delete' | 'update'" })['~standard'] },
  form: {
    '~standard': type({
      'version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'shapes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            type: ShapeTypeSchema,
            'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'z_order?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'rotation?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 360'),
            'points?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              ).array(),
            ),
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            'score?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 1'),
            'elements?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  type: ShapeTypeSchema,
                  'occluded?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'z_order?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  'rotation?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 360'),
                  'points?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    ).array(),
                  ),
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  label_id: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'group?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= 0'),
                    ).or('null'),
                  ),
                  'source?': type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  'score?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 1'),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'tracks?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            frame: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            shapes: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  type: ShapeTypeSchema,
                  'occluded?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'z_order?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  'rotation?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0 & number <= 360'),
                  'points?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    ).array(),
                  ),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                }),
              ).array(),
            ),
            'elements?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).or('null'),
                  ),
                  label_id: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'group?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= 0'),
                    ).or('null'),
                  ),
                  'source?': type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  frame: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                  'attributes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        spec_id: type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        value: type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        ),
                      }),
                    ).array(),
                  ),
                  shapes: type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        type: ShapeTypeSchema,
                        'occluded?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'outside?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'z_order?': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                        'rotation?': type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          })
                          .to('number >= 0 & number <= 360'),
                        'points?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          ).array(),
                        ),
                        'attributes?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              spec_id: type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                              value: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                              ),
                            }),
                          ).array(),
                        ),
                        'id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            }),
                          ).or('null'),
                        ),
                        frame: type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      }),
                    ).array(),
                  ),
                }),
              ).array(),
            ),
          }),
        ).array(),
      ),
      'intervals?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'id?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).or('null'),
            ),
            label_id: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            'group?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).or('null'),
            ),
            'source?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'attributes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  spec_id: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
              ).array(),
            ),
            'score?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 1'),
            start: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0')
              .describe('Must be within the task frame bounds.'),
            stop: type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              )
                .or('null')
                .describe('Exclusive interval end. May be one greater than the task stop frame.'),
            ),
          }),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': PatchedLabeledDataRequestSchema['~standard'] },
  response: { '~standard': LabeledDataSchema['~standard'] },
})

export const postApiTasksIdBackupExportHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'lightweight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'location?': "'cloud_storage' | 'local'",
    })['~standard'],
  },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const getApiTasksIdDataIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'quality?': "'compressed' | 'original'",
      type: "'chunk' | 'context_image' | 'frame'",
    })['~standard'],
  },
})

export const postApiTasksIdDataIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'upload-finish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'upload-multiple?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'upload-start?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'chunk_size?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Maximum number of frames per chunk'),
      ),
      'image_quality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe(
          'Image quality to use during annotation, required for image and video-based tasks',
        ),
      'start_frame?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647')
        .describe('First frame index'),
      'stop_frame?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647')
        .describe('Last frame index'),
      'frame_filter?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("Frame filter. The only supported syntax is: 'step=N'"),
      'client_files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        ),
      'server_files?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          ).array(),
        )
        .describe(
          '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        ),
      'remote_files?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          ).array(),
        )
        .describe(
          '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        ),
      'use_zip_chunks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
        ),
      'server_files_exclude?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          ).array(),
        )
        .describe(
          "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
        ),
      'cloud_storage_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        )
          .or('null')
          .describe(
            'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
          ),
      ),
      'use_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
        ),
      'copy_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
        ),
      'storage_method?': StorageMethodSchema,
      'sorting_method?': SortingMethodSchema,
      'filename_pattern?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
        ),
      'job_file_mapping?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                  ),
              ).array(),
            ),
          ).array(),
        )
        .describe(
          '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
        ),
      'upload_file_order?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          ).array(),
        )
        .describe(
          'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
        ),
      'validation_params?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            mode: ValidationModeSchema,
            'frame_selection_method?': FrameSelectionMethodSchema,
            'random_seed?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0')
              .describe(
                'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
              ),
            'frames?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                    ),
                ).array(),
              )
              .describe(
                'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
              ),
            'frame_count?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1')
              .describe(
                'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
              ),
            'frame_share?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe(
                'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
              ),
            'frames_per_job_count?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1')
              .describe(
                'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
              ),
            'frames_per_job_share?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe(
                'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
              ),
          }),
        ).or('null'),
      ),
    }).describe(
      'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
    )['~standard'],
  },
  json: { '~standard': DataRequestSchema['~standard'] },
  response: { '~standard': DataResponseSchema['~standard'] },
})

export const getApiTasksIdDataMetaHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DataMetaReadSchema['~standard'] },
})

export const patchApiTasksIdDataMetaHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedDataMetaWriteRequestSchema['~standard'] },
  response: { '~standard': DataMetaReadSchema['~standard'] },
})

export const postApiTasksIdDatasetExportHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      format: 'string',
      'location?': "'cloud_storage' | 'local'",
      'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const getApiTasksIdPreviewHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'prefer?': 'string' })['~standard'] },
})

export const getApiTasksIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RqStatusSchema['~standard'] },
})

export const getApiTasksIdValidationLayoutHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TaskValidationLayoutReadSchema['~standard'] },
})

export const patchApiTasksIdValidationLayoutHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedTaskValidationLayoutWriteRequestSchema['~standard'] },
  response: { '~standard': TaskValidationLayoutReadSchema['~standard'] },
})

export const postApiTasksBackupIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'location?': "'cloud_storage' | 'local'",
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  form: { '~standard': TaskFileRequestSchema['~standard'] },
  json: { '~standard': TaskFileRequestSchema['~standard'] },
  response: { '~standard': RqIdSchema['~standard'] },
})

export const getApiUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'first_name?': 'string',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_name?': 'string',
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'sort?': 'string',
      'username?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedMetaUserListSchema['~standard'] },
})

export const getApiUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': MetaUserSchema['~standard'] },
})

export const deleteApiUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedUserRequestSchema['~standard'] },
  response: { '~standard': MetaUserSchema['~standard'] },
})

export const getApiUsersSelfHandler = defineHandler({
  response: { '~standard': MetaUserSchema['~standard'] },
})

export const getApiWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'owner?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'sort?': 'string',
      'target_url?': 'string',
      'type?': "'organization' | 'project' | 'server'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  response: { '~standard': PaginatedWebhookReadListSchema['~standard'] },
})

export const postApiWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'org?': 'string',
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-organization?': 'string' })['~standard'] },
  json: { '~standard': WebhookWriteRequestSchema['~standard'] },
  response: { '~standard': WebhookReadSchema['~standard'] },
})

export const getApiWebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WebhookReadSchema['~standard'] },
})

export const putApiWebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WebhookWriteRequestSchema['~standard'] },
  response: { '~standard': WebhookReadSchema['~standard'] },
})

export const deleteApiWebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiWebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PatchedWebhookWriteRequestSchema['~standard'] },
  response: { '~standard': WebhookReadSchema['~standard'] },
})

export const getApiWebhooksIdDeliveriesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PaginatedWebhookDeliveryReadListSchema['~standard'] },
})

export const getApiWebhooksIdDeliveriesDeliveryIdHandler = defineHandler({
  param: {
    '~standard': type({
      delivery_id: type('string').and(/^\d+$/),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WebhookDeliveryReadSchema['~standard'] },
})

export const postApiWebhooksIdDeliveriesDeliveryIdRedeliveryHandler = defineHandler({
  param: {
    '~standard': type({
      delivery_id: type('string').and(/^\d+$/),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postApiWebhooksIdPingHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WebhookDeliveryReadSchema['~standard'] },
})

export const getApiWebhooksEventsHandler = defineHandler({
  query: {
    '~standard': type({ 'type?': "'all' | 'organization' | 'project' | 'server'" })['~standard'],
  },
  response: { '~standard': EventsSchema['~standard'] },
})
