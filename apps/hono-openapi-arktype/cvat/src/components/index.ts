import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'About' })

export type About = typeof AboutSchema.infer

export const AcceptInvitationReadSchema = type({ organization_slug: 'string' }).configure({
  ref: 'AcceptInvitationRead',
})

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
}).configure({ ref: 'BasicUser' })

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
}).configure({ ref: 'AccessTokenRead' })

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
}).configure({ ref: 'AccessTokenWriteRequest' })

export type AccessTokenWriteRequest = typeof AccessTokenWriteRequestSchema.infer

export const AggregationEnumSchema = type("'micro' | 'mean' | 'label'")
  .describe('* `micro` - micro\n* `mean` - mean\n* `label` - label')
  .configure({ ref: 'AggregationEnum' })

export type AggregationEnum = typeof AggregationEnumSchema.infer

export const AllWebhookTypeSchema = type("'organization' | 'project' | 'server' | 'all'")
  .describe(
    '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER\n* `all` - ALL',
  )
  .configure({ ref: 'AllWebhookType' })

export type AllWebhookType = typeof AllWebhookTypeSchema.infer

export const AnnotationConflictTypeSchema = type(
  "'missing_annotation' | 'extra_annotation' | 'mismatching_label' | 'mismatching_direction' | 'mismatching_attributes' | 'mismatching_groups' | 'covered_annotation'",
)
  .describe(
    '* `missing_annotation` - MISSING_ANNOTATION\n* `extra_annotation` - EXTRA_ANNOTATION\n* `mismatching_label` - MISMATCHING_LABEL\n* `mismatching_direction` - MISMATCHING_DIRECTION\n* `mismatching_attributes` - MISMATCHING_ATTRIBUTES\n* `mismatching_groups` - MISMATCHING_GROUPS\n* `covered_annotation` - COVERED_ANNOTATION',
  )
  .configure({ ref: 'AnnotationConflictType' })

export type AnnotationConflictType = typeof AnnotationConflictTypeSchema.infer

export const AnnotationConflictAnnotationTypeSchema = type("'tag' | 'shape' | 'track'")
  .describe('* `tag` - TAG\n* `shape` - SHAPE\n* `track` - TRACK')
  .configure({ ref: 'AnnotationConflictAnnotationType' })

export type AnnotationConflictAnnotationType = typeof AnnotationConflictAnnotationTypeSchema.infer

export const ShapeTypeSchema = type(
  "'rectangle' | 'polygon' | 'polyline' | 'points' | 'ellipse' | 'cuboid' | 'mask' | 'skeleton'",
)
  .describe(
    '* `rectangle` - RECTANGLE\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `points` - POINTS\n* `ellipse` - ELLIPSE\n* `cuboid` - CUBOID\n* `mask` - MASK\n* `skeleton` - SKELETON',
  )
  .configure({ ref: 'ShapeType' })

export type ShapeType = typeof ShapeTypeSchema.infer

export const NullEnumSchema = type('null').configure({ ref: 'NullEnum' })

export type NullEnum = typeof NullEnumSchema.infer

export const AnnotationIdSchema = type({
  'obj_id?': 'number.integer',
  'job_id?': 'number.integer',
  'type?': AnnotationConflictAnnotationTypeSchema,
  'shape_type?': type(type(ShapeTypeSchema).or(NullEnumSchema)).or('null'),
}).configure({ ref: 'AnnotationId' })

export type AnnotationId = typeof AnnotationIdSchema.infer

export const AnnotationConflictSeveritySchema = type("'error'")
  .describe('* `error` - ERROR')
  .configure({ ref: 'AnnotationConflictSeverity' })

export type AnnotationConflictSeverity = typeof AnnotationConflictSeveritySchema.infer

export const AnnotationConflictRequirementSchema = type({
  'id?': 'number.integer',
  'name?': 'string',
}).configure({ ref: 'AnnotationConflictRequirement' })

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
}).configure({ ref: 'AnnotationConflict' })

export type AnnotationConflict = typeof AnnotationConflictSchema.infer

export const AnnotationFileRequestSchema = type({ annotation_file: 'File' }).configure({
  ref: 'AnnotationFileRequest',
})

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
}).configure({ ref: 'AnnotationGuideRead' })

export type AnnotationGuideRead = typeof AnnotationGuideReadSchema.infer

export const AnnotationGuideWriteRequestSchema = type({
  'task_id?': 'number.integer | null',
  'project_id?': 'number.integer | null',
  'markdown?': 'string',
}).configure({ ref: 'AnnotationGuideWriteRequest' })

export type AnnotationGuideWriteRequest = typeof AnnotationGuideWriteRequestSchema.infer

export const AnnotationTypeEnumSchema = type(
  "'tag' | 'rectangle' | 'skeleton' | 'skeleton_keypoint' | 'points' | 'polyline' | 'mask' | 'polygon' | 'ellipse'",
)
  .describe(
    '* `tag` - Tag\n* `rectangle` - Rectangle\n* `skeleton` - Skeleton\n* `skeleton_keypoint` - Skeleton Keypoint\n* `points` - Points\n* `polyline` - Polyline\n* `mask` - Mask\n* `polygon` - Polygon\n* `ellipse` - Ellipse',
  )
  .configure({ ref: 'AnnotationTypeEnum' })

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
}).configure({ ref: 'AssetRead' })

export type AssetRead = typeof AssetReadSchema.infer

export const AssetWriteRequestSchema = type({ guide_id: 'number.integer', file: 'File' }).configure(
  { ref: 'AssetWriteRequest' },
)

export type AssetWriteRequest = typeof AssetWriteRequestSchema.infer

export const InputTypeEnumSchema = type("'checkbox' | 'radio' | 'number' | 'text' | 'select'")
  .describe(
    '* `checkbox` - CHECKBOX\n* `radio` - RADIO\n* `number` - NUMBER\n* `text` - TEXT\n* `select` - SELECT',
  )
  .configure({ ref: 'InputTypeEnum' })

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
}).configure({ ref: 'Attribute' })

export type Attribute = typeof AttributeSchema.infer

export const ComparatorEnumSchema = type("'exact' | 'levenshtein'")
  .describe('* `exact` - exact\n* `levenshtein` - levenshtein')
  .configure({ ref: 'ComparatorEnum' })

export type ComparatorEnum = typeof ComparatorEnumSchema.infer

export const AttributeComparisonDefaultRuleSchema = type({
  'enabled?': 'boolean | null',
  'comparator?': type(type(ComparatorEnumSchema).or(NullEnumSchema)).or('null'),
  'threshold?': 'number >= 0 & number <= 1 | null',
}).configure({ ref: 'AttributeComparisonDefaultRule' })

export type AttributeComparisonDefaultRule = typeof AttributeComparisonDefaultRuleSchema.infer

export const AttributeComparisonRuleSchema = type({
  spec_id: type('number.integer').describe('AttributeSpec id to override.'),
  enabled: 'boolean',
  'comparator?': type(type(ComparatorEnumSchema).or(NullEnumSchema)).or('null'),
  'threshold?': 'number >= 0 & number <= 1 | null',
}).configure({ ref: 'AttributeComparisonRule' })

export type AttributeComparisonRule = typeof AttributeComparisonRuleSchema.infer

export const AttributeComparisonSchema = type({
  'default?': type(AttributeComparisonDefaultRuleSchema).or('null'),
  'rules?': type(AttributeComparisonRuleSchema).array(),
}).configure({ ref: 'AttributeComparison' })

export type AttributeComparison = typeof AttributeComparisonSchema.infer

export const AttributeComparisonDefaultRuleRequestSchema = type({
  'enabled?': 'boolean | null',
  'comparator?': type(type(ComparatorEnumSchema).or(NullEnumSchema)).or('null'),
  'threshold?': 'number >= 0 & number <= 1 | null',
}).configure({ ref: 'AttributeComparisonDefaultRuleRequest' })

export type AttributeComparisonDefaultRuleRequest =
  typeof AttributeComparisonDefaultRuleRequestSchema.infer

export const AttributeComparisonRuleRequestSchema = type({
  spec_id: type('number.integer').describe('AttributeSpec id to override.'),
  enabled: 'boolean',
  'comparator?': type(type(ComparatorEnumSchema).or(NullEnumSchema)).or('null'),
  'threshold?': 'number >= 0 & number <= 1 | null',
}).configure({ ref: 'AttributeComparisonRuleRequest' })

export type AttributeComparisonRuleRequest = typeof AttributeComparisonRuleRequestSchema.infer

export const AttributeComparisonRequestSchema = type({
  'default?': type(AttributeComparisonDefaultRuleRequestSchema).or('null'),
  'rules?': type(AttributeComparisonRuleRequestSchema).array(),
}).configure({ ref: 'AttributeComparisonRequest' })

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
}).configure({ ref: 'AttributeRequest' })

export type AttributeRequest = typeof AttributeRequestSchema.infer

export const AttributeValSchema = type({
  spec_id: 'number.integer',
  value: type('string').narrow(
    (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
  ),
}).configure({ ref: 'AttributeVal' })

export type AttributeVal = typeof AttributeValSchema.infer

export const AttributeValRequestSchema = type({
  spec_id: 'number.integer',
  value: type('string').narrow(
    (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
  ),
}).configure({ ref: 'AttributeValRequest' })

export type AttributeValRequest = typeof AttributeValRequestSchema.infer

export const BasicOrganizationSchema = type({
  'id?': 'number.integer',
  'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
}).configure({ ref: 'BasicOrganization' })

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
}).configure({ ref: 'BasicUserRequest' })

export type BasicUserRequest = typeof BasicUserRequestSchema.infer

export const BlankEnumSchema = type("''").configure({ ref: 'BlankEnum' })

export type BlankEnum = typeof BlankEnumSchema.infer

export const ChapterMetadataSchema = type({ 'title?': 'string' }).configure({
  ref: 'ChapterMetadata',
})

export type ChapterMetadata = typeof ChapterMetadataSchema.infer

export const ChapterSchema = type({
  id: 'number.integer',
  start: 'number.integer',
  stop: 'number.integer',
  metadata: ChapterMetadataSchema,
}).configure({ ref: 'Chapter' })

export type Chapter = typeof ChapterSchema.infer

export const ChunkTypeSchema = type("'video' | 'imageset' | 'audio_mp3'")
  .describe('* `video` - VIDEO\n* `imageset` - IMAGESET\n* `audio_mp3` - AUDIO_MP3')
  .configure({ ref: 'ChunkType' })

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
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const ClientEventsSchema = type({
  'events?': type(EventSchema).array(),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ClientEvents' })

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
}).configure({ ref: 'EventRequest' })

export type EventRequest = typeof EventRequestSchema.infer

export const ClientEventsRequestSchema = type({
  'events?': type(EventRequestSchema).array(),
  'previous_event?': type(EventRequestSchema).or('null'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ClientEventsRequest' })

export type ClientEventsRequest = typeof ClientEventsRequestSchema.infer

export const FileInfoTypeEnumSchema = type("'REG' | 'DIR'")
  .describe('* `REG` - REG\n* `DIR` - DIR')
  .configure({ ref: 'FileInfoTypeEnum' })

export type FileInfoTypeEnum = typeof FileInfoTypeEnumSchema.infer

export const FileInfoSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  type: FileInfoTypeEnumSchema,
  mime_type: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
}).configure({ ref: 'FileInfo' })

export type FileInfo = typeof FileInfoSchema.infer

export const CloudStorageContentSchema = type({
  'next?': type('string | null').describe(
    'This token is used to continue listing files in the bucket.',
  ),
  content: type(FileInfoSchema).array(),
}).configure({ ref: 'CloudStorageContent' })

export type CloudStorageContent = typeof CloudStorageContentSchema.infer

export const ProviderTypeEnumSchema = type(
  "'AWS_S3_BUCKET' | 'AZURE_CONTAINER' | 'GOOGLE_CLOUD_STORAGE'",
)
  .describe(
    '* `AWS_S3_BUCKET` - Amazon S3\n* `AZURE_CONTAINER` - Azure Blob Storage\n* `GOOGLE_CLOUD_STORAGE` - Google Cloud Storage',
  )
  .configure({ ref: 'ProviderTypeEnum' })

export type ProviderTypeEnum = typeof ProviderTypeEnumSchema.infer

export const CredentialsTypeEnumSchema = type(
  "'KEY_SECRET_KEY_PAIR' | 'ACCOUNT_NAME_TOKEN_PAIR' | 'KEY_FILE_PATH' | 'ANONYMOUS_ACCESS' | 'CONNECTION_STRING'",
)
  .describe(
    '* `KEY_SECRET_KEY_PAIR` - KEY_SECRET_KEY_PAIR\n* `ACCOUNT_NAME_TOKEN_PAIR` - ACCOUNT_NAME_TOKEN_PAIR\n* `KEY_FILE_PATH` - KEY_FILE_PATH\n* `ANONYMOUS_ACCESS` - ANONYMOUS_ACCESS\n* `CONNECTION_STRING` - CONNECTION_STRING',
  )
  .configure({ ref: 'CredentialsTypeEnum' })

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
}).configure({ ref: 'CloudStorageRead' })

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
}).configure({ ref: 'CloudStorageWriteRequest' })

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
}).configure({ ref: 'CommentRead' })

export type CommentRead = typeof CommentReadSchema.infer

export const CommentWriteRequestSchema = type({
  issue: 'number.integer',
  'message?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'CommentWriteRequest' })

export type CommentWriteRequest = typeof CommentWriteRequestSchema.infer

export const CommentsSummarySchema = type({
  'count?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'CommentsSummary' })

export type CommentsSummary = typeof CommentsSummarySchema.infer

export const ConsensusMergeCreateRequestSchema = type({
  'task_id?': 'number.integer',
  'job_id?': 'number.integer',
}).configure({ ref: 'ConsensusMergeCreateRequest' })

export type ConsensusMergeCreateRequest = typeof ConsensusMergeCreateRequestSchema.infer

export const ConsensusSettingsSchema = type({
  'id?': 'number.integer',
  'task_id?': 'number.integer',
  'iou_threshold?': type('number >= 0 & number <= 1').describe(
    'Pairwise annotation matching IoU threshold',
  ),
}).configure({ ref: 'ConsensusSettings' })

export type ConsensusSettings = typeof ConsensusSettingsSchema.infer

export const CreatedViaEnumSchema = type(
  "'registration' | 'social' | 'sso' | 'ldap' | 'invitation'",
)
  .describe(
    '* `registration` - Registration\n* `social` - Social\n* `sso` - SSO\n* `ldap` - LDAP\n* `invitation` - Invitation',
  )
  .configure({ ref: 'CreatedViaEnum' })

export type CreatedViaEnum = typeof CreatedViaEnumSchema.infer

export const CvatUsageReasonEnumSchema = type(
  "'work_project' | 'academic_research' | 'teaching_or_coursework' | 'personal_project'",
)
  .describe(
    '* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
  )
  .configure({ ref: 'CvatUsageReasonEnum' })

export type CvatUsageReasonEnum = typeof CvatUsageReasonEnumSchema.infer

export const FileMetadataTypeEnumSchema = type("'file'")
  .describe('* `file` - file')
  .configure({ ref: 'FileMetadataTypeEnum' })

export type FileMetadataTypeEnum = typeof FileMetadataTypeEnumSchema.infer

export const FileMetadataSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'type?': FileMetadataTypeEnumSchema,
}).configure({ ref: 'FileMetadata' })

export type FileMetadata = typeof FileMetadataSchema.infer

export const RelatedImageMetadataTypeEnumSchema = type("'related_image'")
  .describe('* `related_image` - related_image')
  .configure({ ref: 'RelatedImageMetadataTypeEnum' })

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
}).configure({ ref: 'RelatedImageMetadata' })

export type RelatedImageMetadata = typeof RelatedImageMetadataSchema.infer

export const RelatedFileMetadataSchema = type(type(FileMetadataSchema).and({ type: "'file'" }))
  .or(type(RelatedImageMetadataSchema).and({ type: "'related_image'" }))
  .configure({ ref: 'RelatedFileMetadata' })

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
}).configure({ ref: 'FrameMeta' })

export type FrameMeta = typeof FrameMetaSchema.infer

export const StorageTypeSchema = type("'cloud_storage' | 'local' | 'share'")
  .describe('* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL\n* `share` - SHARE')
  .configure({ ref: 'StorageType' })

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
}).configure({ ref: 'DataMetaRead' })

export type DataMetaRead = typeof DataMetaReadSchema.infer

export const StorageMethodSchema = type("'cache' | 'file_system'")
  .describe('* `cache` - CACHE\n* `file_system` - FILE_SYSTEM')
  .configure({ ref: 'StorageMethod' })

export type StorageMethod = typeof StorageMethodSchema.infer

export const SortingMethodSchema = type("'lexicographical' | 'natural' | 'predefined' | 'random'")
  .describe(
    '* `lexicographical` - LEXICOGRAPHICAL\n* `natural` - NATURAL\n* `predefined` - PREDEFINED\n* `random` - RANDOM',
  )
  .configure({ ref: 'SortingMethod' })

export type SortingMethod = typeof SortingMethodSchema.infer

export const ValidationModeSchema = type("'gt' | 'gt_pool'")
  .describe('* `gt` - GT\n* `gt_pool` - GT_POOL')
  .configure({ ref: 'ValidationMode' })

export type ValidationMode = typeof ValidationModeSchema.infer

export const FrameSelectionMethodSchema = type("'random_uniform' | 'random_per_job' | 'manual'")
  .describe(
    '* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
  )
  .configure({ ref: 'FrameSelectionMethod' })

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
}).configure({ ref: 'ValidationParamsRequest' })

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
})
  .describe(
    'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
  )
  .configure({ ref: 'DataRequest' })

export type DataRequest = typeof DataRequestSchema.infer

export const RqIdSchema = type({ rq_id: type('string').describe('Request id') }).configure({
  ref: 'RqId',
})

export type RqId = typeof RqIdSchema.infer

export const DataResponseSchema = type(RqIdSchema).or('File').configure({ ref: 'DataResponse' })

export type DataResponse = typeof DataResponseSchema.infer

export const DatasetFileRequestSchema = type({ dataset_file: 'File' }).configure({
  ref: 'DatasetFileRequest',
})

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
}).configure({ ref: 'DatasetFormat' })

export type DatasetFormat = typeof DatasetFormatSchema.infer

export const DatasetFormatsSchema = type({
  importers: type(DatasetFormatSchema).array(),
  exporters: type(DatasetFormatSchema).array(),
}).configure({ ref: 'DatasetFormats' })

export type DatasetFormats = typeof DatasetFormatsSchema.infer

export const EventGroupSchema = type({ 'display_name?': 'string' }).configure({ ref: 'EventGroup' })

export type EventGroup = typeof EventGroupSchema.infer

export const WebhooksEventSchema = type({ 'key?': 'string', 'group?': EventGroupSchema }).configure(
  { ref: 'WebhooksEvent' },
)

export type WebhooksEvent = typeof WebhooksEventSchema.infer

export const EventsSchema = type({
  webhook_type: AllWebhookTypeSchema,
  'events?': type(WebhooksEventSchema).array(),
}).configure({ ref: 'Events' })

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
  .configure({ ref: 'EventsEnum' })

export type EventsEnum = typeof EventsEnumSchema.infer

export const ExtrapolationEnumSchema = type("'clamp'")
  .describe('* `clamp` - clamp')
  .configure({ ref: 'ExtrapolationEnum' })

export type ExtrapolationEnum = typeof ExtrapolationEnumSchema.infer

export const FunctionCallParamsSchema = type({
  id: type('string | null').describe('The name of the function'),
  task: type('number.integer | null').describe('The id of the task'),
  'job?': type('number.integer').describe('The id of the job'),
  threshold: 'number | null',
}).configure({ ref: 'FunctionCallParams' })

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
}).configure({ ref: 'FunctionCall' })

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
}).configure({ ref: 'SublabelMappingEntryRequest' })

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
}).configure({ ref: 'LabelMappingEntryRequest' })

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
}).configure({ ref: 'FunctionCallRequest' })

export type FunctionCallRequest = typeof FunctionCallRequestSchema.infer

export const GroundTruthJobCreateTypeEnumSchema = type("'ground_truth'")
  .describe('* `ground_truth` - GROUND_TRUTH')
  .configure({ ref: 'GroundTruthJobCreateTypeEnum' })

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
}).configure({ ref: 'GroundTruthJobCreateRequest' })

export type GroundTruthJobCreateRequest = typeof GroundTruthJobCreateRequestSchema.infer

export const InputEnumSchema = type("'gt.shape_area'")
  .describe('* `gt.shape_area` - gt.shape_area')
  .configure({ ref: 'InputEnum' })

export type InputEnum = typeof InputEnumSchema.infer

export const RoleEnumSchema = type("'worker' | 'supervisor' | 'maintainer' | 'owner'")
  .describe(
    '* `worker` - Worker\n* `supervisor` - Supervisor\n* `maintainer` - Maintainer\n* `owner` - Owner',
  )
  .configure({ ref: 'RoleEnum' })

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
}).configure({ ref: 'InvitationRead' })

export type InvitationRead = typeof InvitationReadSchema.infer

export const InvitationWriteRequestSchema = type({
  role: RoleEnumSchema,
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'InvitationWriteRequest' })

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
}).configure({ ref: 'IssueRead' })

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
}).configure({ ref: 'IssueWriteRequest' })

export type IssueWriteRequest = typeof IssueWriteRequestSchema.infer

export const IssuesSummarySchema = type({
  'url?': 'string.url',
  'count?': 'number.integer',
}).configure({ ref: 'IssuesSummary' })

export type IssuesSummary = typeof IssuesSummarySchema.infer

export const JobStatusSchema = type("'annotation' | 'validation' | 'completed'")
  .describe('* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `completed` - COMPLETED')
  .configure({ ref: 'JobStatus' })

export type JobStatus = typeof JobStatusSchema.infer

export const JobStageSchema = type("'annotation' | 'validation' | 'acceptance'")
  .describe('* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `acceptance` - ACCEPTANCE')
  .configure({ ref: 'JobStage' })

export type JobStage = typeof JobStageSchema.infer

export const OperationStatusSchema = type("'new' | 'in progress' | 'completed' | 'rejected'")
  .describe(
    '* `new` - NEW\n* `in progress` - IN_PROGRESS\n* `completed` - COMPLETED\n* `rejected` - REJECTED',
  )
  .configure({ ref: 'OperationStatus' })

export type OperationStatus = typeof OperationStatusSchema.infer

export const LabelsSummarySchema = type({ 'url?': 'string.url' }).configure({
  ref: 'LabelsSummary',
})

export type LabelsSummary = typeof LabelsSummarySchema.infer

export const JobTypeSchema = type("'annotation' | 'ground_truth' | 'replica'")
  .describe('* `annotation` - ANNOTATION\n* `ground_truth` - GROUND_TRUTH\n* `replica` - REPLICA')
  .configure({ ref: 'JobType' })

export type JobType = typeof JobTypeSchema.infer

export const LocationEnumSchema = type("'cloud_storage' | 'local'")
  .describe('* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL')
  .configure({ ref: 'LocationEnum' })

export type LocationEnum = typeof LocationEnumSchema.infer

export const StorageSchema = type({
  'id?': 'number.integer',
  'location?': LocationEnumSchema,
  'cloud_storage_id?': 'number.integer | null',
}).configure({ ref: 'Storage' })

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
}).configure({ ref: 'JobRead' })

export type JobRead = typeof JobReadSchema.infer

export const JobValidationLayoutReadSchema = type({
  'honeypot_count?': 'number.integer >= 0',
  'honeypot_frames?': type('number.integer >= 0[]').describe(
    'The list of frame ids for honeypots in the job\n',
  ),
  'honeypot_real_frames?': type('number.integer >= 0[]').describe(
    'The list of real (validation) frame ids for honeypots in the job\n',
  ),
}).configure({ ref: 'JobValidationLayoutRead' })

export type JobValidationLayoutRead = typeof JobValidationLayoutReadSchema.infer

export const ReplicaJobCreateTypeEnumSchema = type("'replica'")
  .describe('* `replica` - REPLICA')
  .configure({ ref: 'ReplicaJobCreateTypeEnum' })

export type ReplicaJobCreateTypeEnum = typeof ReplicaJobCreateTypeEnumSchema.infer

export const ReplicaJobCreateRequestSchema = type({
  'assignee?': 'number.integer | null',
  type: ReplicaJobCreateTypeEnumSchema,
  task_id: 'number.integer',
  parent_job_id: 'number.integer',
}).configure({ ref: 'ReplicaJobCreateRequest' })

export type ReplicaJobCreateRequest = typeof ReplicaJobCreateRequestSchema.infer

export const JobWriteRequestSchema = type(
  type(GroundTruthJobCreateRequestSchema).and({ type: "'ground_truth'" }),
)
  .or(type(ReplicaJobCreateRequestSchema).and({ type: "'replica'" }))
  .configure({ ref: 'JobWriteRequest' })

export type JobWriteRequest = typeof JobWriteRequestSchema.infer

export const JobsSummarySchema = type({
  'count?': 'number.integer',
  completed: 'number.integer | null',
  validation: 'number.integer | null',
  'url?': 'string.url',
}).configure({ ref: 'JobsSummary' })

export type JobsSummary = typeof JobsSummarySchema.infer

export const LabelTypeSchema = type(
  "'any' | 'cuboid' | 'ellipse' | 'mask' | 'points' | 'polygon' | 'polyline' | 'rectangle' | 'skeleton' | 'interval' | 'tag'",
)
  .describe(
    '* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  )
  .configure({ ref: 'LabelType' })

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
}).configure({ ref: 'Sublabel' })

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
}).configure({ ref: 'Label' })

export type Label = typeof LabelSchema.infer

export const LabeledImageSchema = type({
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': 'string',
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValSchema).array(),
}).configure({ ref: 'LabeledImage' })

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
}).configure({ ref: 'SubLabeledShape' })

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
}).configure({ ref: 'LabeledShape' })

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
}).configure({ ref: 'TrackedShape' })

export type TrackedShape = typeof TrackedShapeSchema.infer

export const SubLabeledTrackSchema = type({
  'id?': 'number.integer | null',
  label_id: 'number.integer >= 0',
  'group?': 'number.integer >= 0 | null',
  'source?': 'string',
  frame: 'number.integer >= 0',
  'attributes?': type(AttributeValSchema).array(),
  shapes: type(TrackedShapeSchema).array(),
}).configure({ ref: 'SubLabeledTrack' })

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
}).configure({ ref: 'LabeledTrack' })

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
}).configure({ ref: 'LabeledInterval' })

export type LabeledInterval = typeof LabeledIntervalSchema.infer

export const LabeledDataSchema = type({
  'version?': 'number.integer',
  'tags?': type(LabeledImageSchema).array(),
  'shapes?': type(LabeledShapeSchema).array(),
  'tracks?': type(LabeledTrackSchema).array(),
  'intervals?': type(LabeledIntervalSchema).array(),
}).configure({ ref: 'LabeledData' })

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
}).configure({ ref: 'LabeledImageRequest' })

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
}).configure({ ref: 'SubLabeledShapeRequest' })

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
}).configure({ ref: 'LabeledShapeRequest' })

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
}).configure({ ref: 'TrackedShapeRequest' })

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
}).configure({ ref: 'SubLabeledTrackRequest' })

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
}).configure({ ref: 'LabeledTrackRequest' })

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
}).configure({ ref: 'LabeledIntervalRequest' })

export type LabeledIntervalRequest = typeof LabeledIntervalRequestSchema.infer

export const LabeledDataRequestSchema = type({
  'version?': 'number.integer',
  'tags?': type(LabeledImageRequestSchema).array(),
  'shapes?': type(LabeledShapeRequestSchema).array(),
  'tracks?': type(LabeledTrackRequestSchema).array(),
  'intervals?': type(LabeledIntervalRequestSchema).array(),
}).configure({ ref: 'LabeledDataRequest' })

export type LabeledDataRequest = typeof LabeledDataRequestSchema.infer

export const LoginSerializerExRequestSchema = type({
  'username?': 'string',
  'email?': 'string.email',
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'LoginSerializerExRequest' })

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
}).configure({ ref: 'MembershipRead' })

export type MembershipRead = typeof MembershipReadSchema.infer

export const PlannedActivitiesEnumSchema = type(
  "'set_up_projects' | 'annotate_data' | 'review_quality' | 'manage_annotators' | 'connect_models' | 'evaluate_for_organization'",
)
  .describe(
    '* `set_up_projects` - set_up_projects\n* `annotate_data` - annotate_data\n* `review_quality` - review_quality\n* `manage_annotators` - manage_annotators\n* `connect_models` - connect_models\n* `evaluate_for_organization` - evaluate_for_organization',
  )
  .configure({ ref: 'PlannedActivitiesEnum' })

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
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const MetaUserSchema = type(UserSchema).or(BasicUserSchema).configure({ ref: 'MetaUser' })

export type MetaUser = typeof MetaUserSchema.infer

export const OnlineFunctionCallRequestSchema = type({
  'job?': 'number.integer',
  'task?': 'number.integer',
}).configure({ ref: 'OnlineFunctionCallRequest' })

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
}).configure({ ref: 'OrganizationRead' })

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
}).configure({ ref: 'OrganizationWriteRequest' })

export type OrganizationWriteRequest = typeof OrganizationWriteRequestSchema.infer

export const PaginatedAccessTokenReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(AccessTokenReadSchema).array(),
}).configure({ ref: 'PaginatedAccessTokenReadList' })

export type PaginatedAccessTokenReadList = typeof PaginatedAccessTokenReadListSchema.infer

export const PaginatedAnnotationConflictListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(AnnotationConflictSchema).array(),
}).configure({ ref: 'PaginatedAnnotationConflictList' })

export type PaginatedAnnotationConflictList = typeof PaginatedAnnotationConflictListSchema.infer

export const PaginatedCloudStorageReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(CloudStorageReadSchema).array(),
}).configure({ ref: 'PaginatedCloudStorageReadList' })

export type PaginatedCloudStorageReadList = typeof PaginatedCloudStorageReadListSchema.infer

export const PaginatedCommentReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(CommentReadSchema).array(),
}).configure({ ref: 'PaginatedCommentReadList' })

export type PaginatedCommentReadList = typeof PaginatedCommentReadListSchema.infer

export const PaginatedConsensusSettingsListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(ConsensusSettingsSchema).array(),
}).configure({ ref: 'PaginatedConsensusSettingsList' })

export type PaginatedConsensusSettingsList = typeof PaginatedConsensusSettingsListSchema.infer

export const PaginatedInvitationReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(InvitationReadSchema).array(),
}).configure({ ref: 'PaginatedInvitationReadList' })

export type PaginatedInvitationReadList = typeof PaginatedInvitationReadListSchema.infer

export const PaginatedIssueReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(IssueReadSchema).array(),
}).configure({ ref: 'PaginatedIssueReadList' })

export type PaginatedIssueReadList = typeof PaginatedIssueReadListSchema.infer

export const PaginatedJobReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(JobReadSchema).array(),
}).configure({ ref: 'PaginatedJobReadList' })

export type PaginatedJobReadList = typeof PaginatedJobReadListSchema.infer

export const PaginatedLabelListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(LabelSchema).array(),
}).configure({ ref: 'PaginatedLabelList' })

export type PaginatedLabelList = typeof PaginatedLabelListSchema.infer

export const PaginatedMembershipReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(MembershipReadSchema).array(),
}).configure({ ref: 'PaginatedMembershipReadList' })

export type PaginatedMembershipReadList = typeof PaginatedMembershipReadListSchema.infer

export const PaginatedMetaUserListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(MetaUserSchema).array(),
}).configure({ ref: 'PaginatedMetaUserList' })

export type PaginatedMetaUserList = typeof PaginatedMetaUserListSchema.infer

export const PaginatedOrganizationReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(OrganizationReadSchema).array(),
}).configure({ ref: 'PaginatedOrganizationReadList' })

export type PaginatedOrganizationReadList = typeof PaginatedOrganizationReadListSchema.infer

export const TasksSummarySchema = type({
  'count?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'TasksSummary' })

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
}).configure({ ref: 'ProjectRead' })

export type ProjectRead = typeof ProjectReadSchema.infer

export const PaginatedProjectReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(ProjectReadSchema).array(),
}).configure({ ref: 'PaginatedProjectReadList' })

export type PaginatedProjectReadList = typeof PaginatedProjectReadListSchema.infer

export const QualityReportTargetSchema = type("'job' | 'task' | 'project'")
  .describe('* `job` - JOB\n* `task` - TASK\n* `project` - PROJECT')
  .configure({ ref: 'QualityReportTarget' })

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
}).configure({ ref: 'QualityReportTasksSummary' })

export type QualityReportTasksSummary = typeof QualityReportTasksSummarySchema.infer

export const QualityReportJobsSummarySchema = type({
  total: type('number.integer').describe('Non-GT jobs in included tasks'),
  excluded: type('number.integer').describe('Jobs excluded by filters'),
  not_checkable: type('number.integer').describe('Included jobs without validation frames'),
  included: type('number.integer').describe('Included job count = total - excluded'),
  completed: type('number.integer').describe('Jobs with all enabled requirements met'),
}).configure({ ref: 'QualityReportJobsSummary' })

export type QualityReportJobsSummary = typeof QualityReportJobsSummarySchema.infer

export const QualityTargetMetricSchema = type(
  "'accuracy' | 'precision' | 'recall' | 'jaccard_index' | 'dice' | 'mean_accuracy' | 'mean_precision' | 'mean_recall' | 'mean_jaccard_index' | 'mean_dice' | 'label_accuracy' | 'label_precision' | 'label_recall' | 'label_jaccard_index' | 'label_dice'",
)
  .describe(
    '* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
  )
  .configure({ ref: 'QualityTargetMetric' })

export type QualityTargetMetric = typeof QualityTargetMetricSchema.infer

export const QualityReportScoreComponentsSchema = type({
  valid_count: 'number.integer',
  missing_count: 'number.integer',
  extra_count: 'number.integer',
}).configure({ ref: 'QualityReportScoreComponents' })

export type QualityReportScoreComponents = typeof QualityReportScoreComponentsSchema.infer

export const QualityReportRequirementCalculationStatusEnumSchema = type(
  "'computed' | 'not_computed'",
)
  .describe('* `computed` - computed\n* `not_computed` - not_computed')
  .configure({ ref: 'QualityReportRequirementCalculationStatusEnum' })

export type QualityReportRequirementCalculationStatusEnum =
  typeof QualityReportRequirementCalculationStatusEnumSchema.infer

export const ReasonEnumSchema = type(
  "'no_annotations' | 'filter_no_matches' | 'required_attributes_missing'",
)
  .describe(
    '* `no_annotations` - no_annotations\n* `filter_no_matches` - filter_no_matches\n* `required_attributes_missing` - required_attributes_missing',
  )
  .configure({ ref: 'ReasonEnum' })

export type ReasonEnum = typeof ReasonEnumSchema.infer

export const QualityReportRequirementCalculationSchema = type({
  status: QualityReportRequirementCalculationStatusEnumSchema,
  'reason?': type(type(ReasonEnumSchema).or(NullEnumSchema)).or('null'),
}).configure({ ref: 'QualityReportRequirementCalculation' })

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
}).configure({ ref: 'QualityReportRequirementSummaryItem' })

export type QualityReportRequirementSummaryItem =
  typeof QualityReportRequirementSummaryItemSchema.infer

export const QualityReportRequirementsSummarySchema = type({
  total: 'number.integer',
  enabled: 'number.integer',
  completed: 'number.integer',
  not_computed: 'number.integer',
  items: type(QualityReportRequirementSummaryItemSchema).array(),
}).configure({ ref: 'QualityReportRequirementsSummary' })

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
}).configure({ ref: 'QualityReportSummary' })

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
}).configure({ ref: 'QualityReport' })

export type QualityReport = typeof QualityReportSchema.infer

export const PaginatedQualityReportListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(QualityReportSchema).array(),
}).configure({ ref: 'PaginatedQualityReportList' })

export type PaginatedQualityReportList = typeof PaginatedQualityReportListSchema.infer

export const SimilarityMetricEnumSchema = type("'iou' | 'oks' | 'boundary_f' | 'equality'")
  .describe('* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality')
  .configure({ ref: 'SimilarityMetricEnum' })

export type SimilarityMetricEnum = typeof SimilarityMetricEnumSchema.infer

export const SimilarityThresholdPolicyTypeEnumSchema = type("'iou'")
  .describe('* `iou` - iou')
  .configure({ ref: 'SimilarityThresholdPolicyTypeEnum' })

export type SimilarityThresholdPolicyTypeEnum = typeof SimilarityThresholdPolicyTypeEnumSchema.infer

export const SimilarityThresholdPolicyModeEnumSchema = type("'constant' | 'linear'")
  .describe('* `constant` - constant\n* `linear` - linear')
  .configure({ ref: 'SimilarityThresholdPolicyModeEnum' })

export type SimilarityThresholdPolicyModeEnum = typeof SimilarityThresholdPolicyModeEnumSchema.infer

export const ThresholdPolicyPointSchema = type({
  x: type('number >= 0').describe('Finite GT shape area in px², strictly greater than zero.'),
  y: 'number >= 0 & number <= 1',
}).configure({ ref: 'ThresholdPolicyPoint' })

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
})
  .describe(
    'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
  )
  .configure({ ref: 'SimilarityThresholdPolicy' })

export type SimilarityThresholdPolicy = typeof SimilarityThresholdPolicySchema.infer

export const QualityPointSizeBaseSchema = type("'image_size' | 'group_bbox_size'")
  .describe('* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE')
  .configure({ ref: 'QualityPointSizeBase' })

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
}).configure({ ref: 'QualityRequirementListItem' })

export type QualityRequirementListItem = typeof QualityRequirementListItemSchema.infer

export const PaginatedQualityRequirementListItemListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(QualityRequirementListItemSchema).array(),
}).configure({ ref: 'PaginatedQualityRequirementListItemList' })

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
}).configure({ ref: 'QualitySettings' })

export type QualitySettings = typeof QualitySettingsSchema.infer

export const PaginatedQualitySettingsListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(QualitySettingsSchema).array(),
}).configure({ ref: 'PaginatedQualitySettingsList' })

export type PaginatedQualitySettingsList = typeof PaginatedQualitySettingsListSchema.infer

export const RequestStatusSchema = type("'queued' | 'started' | 'failed' | 'finished'")
  .describe(
    '* `queued` - Queued\n* `started` - Started\n* `failed` - Failed\n* `finished` - Finished',
  )
  .configure({ ref: 'RequestStatus' })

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
}).configure({ ref: 'RequestDataOperation' })

export type RequestDataOperation = typeof RequestDataOperationSchema.infer

export const UserIdentifiersSchema = type({
  'id?': 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
}).configure({ ref: 'UserIdentifiers' })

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
}).configure({ ref: 'Request' })

export type Request = typeof RequestSchema.infer

export const PaginatedRequestListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(RequestSchema).array(),
}).configure({ ref: 'PaginatedRequestList' })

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
}).configure({ ref: 'TaskRead' })

export type TaskRead = typeof TaskReadSchema.infer

export const PaginatedTaskReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(TaskReadSchema).array(),
}).configure({ ref: 'PaginatedTaskReadList' })

export type PaginatedTaskReadList = typeof PaginatedTaskReadListSchema.infer

export const UserGrowthDataSchema = type({
  'id?': 'number.integer',
  'owner?': BasicUserSchema,
  'github_prompt_shown?': 'boolean',
  'github_prompt_support_clicked?': 'boolean',
  'github_prompt_enabled?': 'boolean',
  'promotion_notifications_allowed?': 'boolean',
}).configure({ ref: 'UserGrowthData' })

export type UserGrowthData = typeof UserGrowthDataSchema.infer

export const PaginatedUserGrowthDataListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(UserGrowthDataSchema).array(),
}).configure({ ref: 'PaginatedUserGrowthDataList' })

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
}).configure({ ref: 'WebhookDeliveryRead' })

export type WebhookDeliveryRead = typeof WebhookDeliveryReadSchema.infer

export const PaginatedWebhookDeliveryReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(WebhookDeliveryReadSchema).array(),
}).configure({ ref: 'PaginatedWebhookDeliveryReadList' })

export type PaginatedWebhookDeliveryReadList = typeof PaginatedWebhookDeliveryReadListSchema.infer

export const WebhookTypeSchema = type("'organization' | 'project' | 'server'")
  .describe('* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER')
  .configure({ ref: 'WebhookType' })

export type WebhookType = typeof WebhookTypeSchema.infer

export const WebhookContentTypeSchema = type("'application/json'")
  .describe('* `application/json` - JSON')
  .configure({ ref: 'WebhookContentType' })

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
}).configure({ ref: 'WebhookRead' })

export type WebhookRead = typeof WebhookReadSchema.infer

export const PaginatedWebhookReadListSchema = type({
  count: 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  results: type(WebhookReadSchema).array(),
}).configure({ ref: 'PaginatedWebhookReadList' })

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
}).configure({ ref: 'PasswordChangeRequest' })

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
})
  .describe('Serializer for confirming a password reset attempt.')
  .configure({ ref: 'PasswordResetConfirmRequest' })

export type PasswordResetConfirmRequest = typeof PasswordResetConfirmRequestSchema.infer

export const PasswordResetSerializerExRequestSchema = type({
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Serializer for requesting a password reset e-mail.')
  .configure({ ref: 'PasswordResetSerializerExRequest' })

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
}).configure({ ref: 'PatchedAccessTokenWriteRequest' })

export type PatchedAccessTokenWriteRequest = typeof PatchedAccessTokenWriteRequestSchema.infer

export const PatchedAnnotationGuideWriteRequestSchema = type({
  'task_id?': 'number.integer | null',
  'project_id?': 'number.integer | null',
  'markdown?': 'string',
}).configure({ ref: 'PatchedAnnotationGuideWriteRequest' })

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
}).configure({ ref: 'PatchedCloudStorageWriteRequest' })

export type PatchedCloudStorageWriteRequest = typeof PatchedCloudStorageWriteRequestSchema.infer

export const PatchedCommentWriteRequestSchema = type({
  'message?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'PatchedCommentWriteRequest' })

export type PatchedCommentWriteRequest = typeof PatchedCommentWriteRequestSchema.infer

export const PatchedConsensusSettingsRequestSchema = type({
  'iou_threshold?': type('number >= 0 & number <= 1').describe(
    'Pairwise annotation matching IoU threshold',
  ),
}).configure({ ref: 'PatchedConsensusSettingsRequest' })

export type PatchedConsensusSettingsRequest = typeof PatchedConsensusSettingsRequestSchema.infer

export const PatchedDataMetaWriteRequestSchema = type({
  'deleted_frames?': 'number.integer >= 0[]',
  'cloud_storage_id?': 'number.integer | null',
}).configure({ ref: 'PatchedDataMetaWriteRequest' })

export type PatchedDataMetaWriteRequest = typeof PatchedDataMetaWriteRequestSchema.infer

export const PatchedIssueWriteRequestSchema = type({
  'position?': 'number[]',
  'assignee?': 'number.integer | null',
  'resolved?': 'boolean',
}).configure({ ref: 'PatchedIssueWriteRequest' })

export type PatchedIssueWriteRequest = typeof PatchedIssueWriteRequestSchema.infer

export const PatchedJobDataMetaWriteRequestSchema = type({
  'deleted_frames?': 'number.integer >= 0[]',
}).configure({ ref: 'PatchedJobDataMetaWriteRequest' })

export type PatchedJobDataMetaWriteRequest = typeof PatchedJobDataMetaWriteRequestSchema.infer

export const PatchedJobValidationLayoutWriteRequestSchema = type({
  'frame_selection_method?': FrameSelectionMethodSchema.describe(
    'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
  ),
  'honeypot_real_frames?': type('number.integer >= 0[]').describe(
    'The list of frame ids. Applicable only to the "manual" frame selection method\n',
  ),
}).configure({ ref: 'PatchedJobValidationLayoutWriteRequest' })

export type PatchedJobValidationLayoutWriteRequest =
  typeof PatchedJobValidationLayoutWriteRequestSchema.infer

export const PatchedJobWriteRequestSchema = type({
  'assignee?': 'number.integer | null',
  'stage?': JobStageSchema,
  'state?': OperationStatusSchema,
}).configure({ ref: 'PatchedJobWriteRequest' })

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
}).configure({ ref: 'SublabelRequest' })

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
}).configure({ ref: 'PatchedLabelRequest' })

export type PatchedLabelRequest = typeof PatchedLabelRequestSchema.infer

export const PatchedLabeledDataRequestSchema = type({
  'version?': 'number.integer',
  'tags?': type(LabeledImageRequestSchema).array(),
  'shapes?': type(LabeledShapeRequestSchema).array(),
  'tracks?': type(LabeledTrackRequestSchema).array(),
  'intervals?': type(LabeledIntervalRequestSchema).array(),
}).configure({ ref: 'PatchedLabeledDataRequest' })

export type PatchedLabeledDataRequest = typeof PatchedLabeledDataRequestSchema.infer

export const PatchedMembershipWriteRequestSchema = type({ 'role?': RoleEnumSchema }).configure({
  ref: 'PatchedMembershipWriteRequest',
})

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
}).configure({ ref: 'PatchedOrganizationWriteRequest' })

export type PatchedOrganizationWriteRequest = typeof PatchedOrganizationWriteRequestSchema.infer

export const StorageRequestSchema = type({
  'location?': LocationEnumSchema,
  'cloud_storage_id?': 'number.integer | null',
}).configure({ ref: 'StorageRequest' })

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
}).configure({ ref: 'PatchedProjectWriteRequest' })

export type PatchedProjectWriteRequest = typeof PatchedProjectWriteRequestSchema.infer

export const ThresholdPolicyPointRequestSchema = type({
  x: type('number >= 0').describe('Finite GT shape area in px², strictly greater than zero.'),
  y: 'number >= 0 & number <= 1',
}).configure({ ref: 'ThresholdPolicyPointRequest' })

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
})
  .describe(
    'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
  )
  .configure({ ref: 'SimilarityThresholdPolicyRequest' })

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
}).configure({ ref: 'PatchedQualityRequirementRequest' })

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
}).configure({ ref: 'QualityRequirementListItemRequest' })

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
}).configure({ ref: 'PatchedQualitySettingsRequest' })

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
}).configure({ ref: 'PatchedTaskValidationLayoutWriteRequest' })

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
}).configure({ ref: 'PatchedTaskWriteRequest' })

export type PatchedTaskWriteRequest = typeof PatchedTaskWriteRequestSchema.infer

export const PatchedUserGrowthDataRequestSchema = type({
  'github_prompt_shown?': 'boolean',
  'github_prompt_support_clicked?': 'boolean',
  'promotion_notifications_allowed?': 'boolean',
}).configure({ ref: 'PatchedUserGrowthDataRequest' })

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
}).configure({ ref: 'PatchedUserRequest' })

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
}).configure({ ref: 'PatchedWebhookWriteRequest' })

export type PatchedWebhookWriteRequest = typeof PatchedWebhookWriteRequestSchema.infer

export const PluginsSchema = type({ ANALYTICS: 'boolean', MODELS: 'boolean' }).configure({
  ref: 'Plugins',
})

export type Plugins = typeof PluginsSchema.infer

export const ProjectFileRequestSchema = type({ project_file: 'File' }).configure({
  ref: 'ProjectFileRequest',
})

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
}).configure({ ref: 'ProjectWriteRequest' })

export type ProjectWriteRequest = typeof ProjectWriteRequestSchema.infer

export const QualityReportConfusionMatrixAxesSchema = type({
  cols: 'string',
  rows: 'string',
}).configure({ ref: 'QualityReportConfusionMatrixAxes' })

export type QualityReportConfusionMatrixAxes = typeof QualityReportConfusionMatrixAxesSchema.infer

export const QualityReportTargetMetricSummaryMetricEnumSchema = type(
  "'accuracy' | 'precision' | 'recall' | 'jaccard_index' | 'dice'",
)
  .describe(
    '* `accuracy` - accuracy\n* `precision` - precision\n* `recall` - recall\n* `jaccard_index` - jaccard_index\n* `dice` - dice',
  )
  .configure({ ref: 'QualityReportTargetMetricSummaryMetricEnum' })

export type QualityReportTargetMetricSummaryMetricEnum =
  typeof QualityReportTargetMetricSummaryMetricEnumSchema.infer

export const QualityReportTargetMetricValuesSchema = type({
  micro: 'number | null',
  mean: 'number | null',
  label: 'number | null',
}).configure({ ref: 'QualityReportTargetMetricValues' })

export type QualityReportTargetMetricValues = typeof QualityReportTargetMetricValuesSchema.infer

export const QualityReportTargetMetricSummarySchema = type({
  metric: QualityReportTargetMetricSummaryMetricEnumSchema,
  aggregation: AggregationEnumSchema,
  values: QualityReportTargetMetricValuesSchema,
  worst_labels: 'string[]',
}).configure({ ref: 'QualityReportTargetMetricSummary' })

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
}).configure({ ref: 'QualityReportConfusionMatrix' })

export type QualityReportConfusionMatrix = typeof QualityReportConfusionMatrixSchema.infer

export const QualityReportCreateRequestSchema = type({
  'task_id?': 'number.integer',
  'project_id?': 'number.integer',
}).configure({ ref: 'QualityReportCreateRequest' })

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
}).configure({ ref: 'QualityRequirement' })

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
})
  .export()
  .QualityRequirementBulkCreateNodeRequestSchema.configure({
    ref: 'QualityRequirementBulkCreateNodeRequest',
  })

export type QualityRequirementBulkCreateNodeRequest =
  typeof QualityRequirementBulkCreateNodeRequestSchema.infer

export const QualityRequirementBulkCreateRequestSchema = type({
  settings_id: 'number.integer',
  requirements: type(QualityRequirementBulkCreateNodeRequestSchema).array(),
}).configure({ ref: 'QualityRequirementBulkCreateRequest' })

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
}).configure({ ref: 'QualityRequirementRequest' })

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
}).configure({ ref: 'QualitySettingsRequest' })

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
}).configure({ ref: 'RegisterSerializerEx' })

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
}).configure({ ref: 'RegisterSerializerExRequest' })

export type RegisterSerializerExRequest = typeof RegisterSerializerExRequestSchema.infer

export const RestAuthDetailSchema = type({ 'detail?': 'string' }).configure({
  ref: 'RestAuthDetail',
})

export type RestAuthDetail = typeof RestAuthDetailSchema.infer

export const RqStatusStateEnumSchema = type("'Queued' | 'Started' | 'Finished' | 'Failed'")
  .describe(
    '* `Queued` - Queued\n* `Started` - Started\n* `Finished` - Finished\n* `Failed` - Failed',
  )
  .configure({ ref: 'RqStatusStateEnum' })

export type RqStatusStateEnum = typeof RqStatusStateEnumSchema.infer

export const RqStatusSchema = type({
  state: RqStatusStateEnumSchema,
  'message?': 'string',
  'progress?': 'number <= 100',
}).configure({ ref: 'RqStatus' })

export type RqStatus = typeof RqStatusSchema.infer

export const TaskFileRequestSchema = type({ task_file: 'File' }).configure({
  ref: 'TaskFileRequest',
})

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
}).configure({ ref: 'TaskValidationLayoutRead' })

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
}).configure({ ref: 'TaskWriteRequest' })

export type TaskWriteRequest = typeof TaskWriteRequestSchema.infer

export const TokenSchema = type({
  key: type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
})
  .describe('Serializer for Token model.')
  .configure({ ref: 'Token' })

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
}).configure({ ref: 'WebhookWriteRequest' })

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
