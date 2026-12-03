import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AboutSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ),
  version: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  logo_url: Schema.String,
  subtitle: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
})

export type About = Schema.Schema.Type<typeof AboutSchema>

export const AcceptInvitationReadSchema = Schema.Struct({ organization_slug: Schema.String })

export type AcceptInvitationRead = Schema.Schema.Type<typeof AcceptInvitationReadSchema>

export const BasicUserSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  username: Schema.String.check(
    Schema.isPattern(/^[\w.@+-]+$/),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ).annotate({
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type BasicUser = Schema.Schema.Type<typeof BasicUserSchema>

export const AccessTokenReadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'A free-form name for the token.', readOnly: true }),
  ),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  expiry_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Once the token expires, clients cannot use it anymore.',
      readOnly: true,
    }),
  ),
  last_used_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The last use date of the token. This field is NOT updated after each\nuser request. The minimum expected resolution should be 1 day.\n',
      readOnly: true,
    }),
  ),
  read_only: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  owner: Schema.optionalKey(BasicUserSchema),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The raw value of the token. Must be saved by the user, returned only once',
    }),
  ),
})

export type AccessTokenRead = Schema.Schema.Type<typeof AccessTokenReadSchema>

export const AccessTokenWriteRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: "A free-form name for the token. Doesn't have to be unique" }),
  expiry_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
    }),
  ),
  read_only: Schema.optionalKey(Schema.Boolean),
})

export type AccessTokenWriteRequest = Schema.Schema.Type<typeof AccessTokenWriteRequestSchema>

export const AggregationEnumSchema = Schema.Literals(['micro', 'mean', 'label']).annotate({
  description: '* `micro` - micro\n* `mean` - mean\n* `label` - label',
})

export type AggregationEnum = Schema.Schema.Type<typeof AggregationEnumSchema>

export const AllWebhookTypeSchema = Schema.Literals([
  'organization',
  'project',
  'server',
  'all',
]).annotate({
  description:
    '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER\n* `all` - ALL',
})

export type AllWebhookType = Schema.Schema.Type<typeof AllWebhookTypeSchema>

export const AnnotationConflictTypeSchema = Schema.Literals([
  'missing_annotation',
  'extra_annotation',
  'mismatching_label',
  'mismatching_direction',
  'mismatching_attributes',
  'mismatching_groups',
  'covered_annotation',
]).annotate({
  description:
    '* `missing_annotation` - MISSING_ANNOTATION\n* `extra_annotation` - EXTRA_ANNOTATION\n* `mismatching_label` - MISMATCHING_LABEL\n* `mismatching_direction` - MISMATCHING_DIRECTION\n* `mismatching_attributes` - MISMATCHING_ATTRIBUTES\n* `mismatching_groups` - MISMATCHING_GROUPS\n* `covered_annotation` - COVERED_ANNOTATION',
})

export type AnnotationConflictType = Schema.Schema.Type<typeof AnnotationConflictTypeSchema>

export const AnnotationConflictAnnotationTypeSchema = Schema.Literals([
  'tag',
  'shape',
  'track',
]).annotate({ description: '* `tag` - TAG\n* `shape` - SHAPE\n* `track` - TRACK' })

export type AnnotationConflictAnnotationType = Schema.Schema.Type<
  typeof AnnotationConflictAnnotationTypeSchema
>

export const ShapeTypeSchema = Schema.Literals([
  'rectangle',
  'polygon',
  'polyline',
  'points',
  'ellipse',
  'cuboid',
  'mask',
  'skeleton',
]).annotate({
  description:
    '* `rectangle` - RECTANGLE\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `points` - POINTS\n* `ellipse` - ELLIPSE\n* `cuboid` - CUBOID\n* `mask` - MASK\n* `skeleton` - SKELETON',
})

export type ShapeType = Schema.Schema.Type<typeof ShapeTypeSchema>

export const NullEnumSchema = Schema.Null

export type NullEnum = Schema.Schema.Type<typeof NullEnumSchema>

export const AnnotationIdSchema = Schema.Struct({
  obj_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  job_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  type: Schema.optionalKey(AnnotationConflictAnnotationTypeSchema.annotate({ readOnly: true })),
  shape_type: Schema.optionalKey(
    Schema.NullOr(Schema.Union([ShapeTypeSchema, NullEnumSchema])).annotate({ readOnly: true }),
  ),
})

export type AnnotationId = Schema.Schema.Type<typeof AnnotationIdSchema>

export const AnnotationConflictSeveritySchema = Schema.Literal('error').annotate({
  description: '* `error` - ERROR',
})

export type AnnotationConflictSeverity = Schema.Schema.Type<typeof AnnotationConflictSeveritySchema>

export const AnnotationConflictRequirementSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type AnnotationConflictRequirement = Schema.Schema.Type<
  typeof AnnotationConflictRequirementSchema
>

export const AnnotationConflictSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  frame: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  type: Schema.optionalKey(AnnotationConflictTypeSchema.annotate({ readOnly: true })),
  annotation_ids: Schema.Array(AnnotationIdSchema),
  report_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  severity: Schema.optionalKey(AnnotationConflictSeveritySchema.annotate({ readOnly: true })),
  attribute_names: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
  requirements: Schema.optionalKey(
    Schema.Array(AnnotationConflictRequirementSchema).annotate({ readOnly: true }),
  ),
})

export type AnnotationConflict = Schema.Schema.Type<typeof AnnotationConflictSchema>

export const AnnotationFileRequestSchema = Schema.Struct({
  annotation_file: Schema.instanceOf(File),
})

export type AnnotationFileRequest = Schema.Schema.Type<typeof AnnotationFileRequestSchema>

export const AnnotationGuideReadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  task_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  project_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  markdown: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type AnnotationGuideRead = Schema.Schema.Type<typeof AnnotationGuideReadSchema>

export const AnnotationGuideWriteRequestSchema = Schema.Struct({
  task_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  markdown: Schema.optionalKey(Schema.String),
})

export type AnnotationGuideWriteRequest = Schema.Schema.Type<
  typeof AnnotationGuideWriteRequestSchema
>

export const AnnotationTypeEnumSchema = Schema.Literals([
  'tag',
  'rectangle',
  'skeleton',
  'skeleton_keypoint',
  'points',
  'polyline',
  'mask',
  'polygon',
  'ellipse',
]).annotate({
  description:
    '* `tag` - Tag\n* `rectangle` - Rectangle\n* `skeleton` - Skeleton\n* `skeleton_keypoint` - Skeleton Keypoint\n* `points` - Points\n* `polyline` - Polyline\n* `mask` - Mask\n* `polygon` - Polygon\n* `ellipse` - Ellipse',
})

export type AnnotationTypeEnum = Schema.Schema.Type<typeof AnnotationTypeEnumSchema>

export const AssetReadSchema = Schema.Struct({
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  filename: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  owner: Schema.optionalKey(BasicUserSchema),
  guide_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})

export type AssetRead = Schema.Schema.Type<typeof AssetReadSchema>

export const AssetWriteRequestSchema = Schema.Struct({
  guide_id: Schema.Number.check(Schema.isInt()),
  file: Schema.instanceOf(File).annotate({ writeOnly: true }),
})

export type AssetWriteRequest = Schema.Schema.Type<typeof AssetWriteRequestSchema>

export const InputTypeEnumSchema = Schema.Literals([
  'checkbox',
  'radio',
  'number',
  'text',
  'select',
]).annotate({
  description:
    '* `checkbox` - CHECKBOX\n* `radio` - RADIO\n* `number` - NUMBER\n* `text` - TEXT\n* `select` - SELECT',
})

export type InputTypeEnum = Schema.Schema.Type<typeof InputTypeEnumSchema>

export const AttributeSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  mutable: Schema.Boolean,
  input_type: InputTypeEnumSchema,
  default_value: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  values: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
})

export type Attribute = Schema.Schema.Type<typeof AttributeSchema>

export const ComparatorEnumSchema = Schema.Literals(['exact', 'levenshtein']).annotate({
  description: '* `exact` - exact\n* `levenshtein` - levenshtein',
})

export type ComparatorEnum = Schema.Schema.Type<typeof ComparatorEnumSchema>

export const AttributeComparisonDefaultRuleSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  comparator: Schema.optionalKey(
    Schema.NullOr(Schema.Union([ComparatorEnumSchema, NullEnumSchema])),
  ),
  threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ),
  ),
})

export type AttributeComparisonDefaultRule = Schema.Schema.Type<
  typeof AttributeComparisonDefaultRuleSchema
>

export const AttributeComparisonRuleSchema = Schema.Struct({
  spec_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'AttributeSpec id to override.',
  }),
  enabled: Schema.Boolean,
  comparator: Schema.optionalKey(
    Schema.NullOr(Schema.Union([ComparatorEnumSchema, NullEnumSchema])),
  ),
  threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ),
  ),
})

export type AttributeComparisonRule = Schema.Schema.Type<typeof AttributeComparisonRuleSchema>

export const AttributeComparisonSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.NullOr(AttributeComparisonDefaultRuleSchema)),
  rules: Schema.optionalKey(Schema.Array(AttributeComparisonRuleSchema)),
})

export type AttributeComparison = Schema.Schema.Type<typeof AttributeComparisonSchema>

export const AttributeComparisonDefaultRuleRequestSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  comparator: Schema.optionalKey(
    Schema.NullOr(Schema.Union([ComparatorEnumSchema, NullEnumSchema])),
  ),
  threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ),
  ),
})

export type AttributeComparisonDefaultRuleRequest = Schema.Schema.Type<
  typeof AttributeComparisonDefaultRuleRequestSchema
>

export const AttributeComparisonRuleRequestSchema = Schema.Struct({
  spec_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'AttributeSpec id to override.',
  }),
  enabled: Schema.Boolean,
  comparator: Schema.optionalKey(
    Schema.NullOr(Schema.Union([ComparatorEnumSchema, NullEnumSchema])),
  ),
  threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ),
  ),
})

export type AttributeComparisonRuleRequest = Schema.Schema.Type<
  typeof AttributeComparisonRuleRequestSchema
>

export const AttributeComparisonRequestSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.NullOr(AttributeComparisonDefaultRuleRequestSchema)),
  rules: Schema.optionalKey(Schema.Array(AttributeComparisonRuleRequestSchema)),
})

export type AttributeComparisonRequest = Schema.Schema.Type<typeof AttributeComparisonRequestSchema>

export const AttributeRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  mutable: Schema.Boolean,
  input_type: InputTypeEnumSchema,
  default_value: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  values: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Delete the attribute and all related annotation values.',
      writeOnly: true,
    }),
  ),
})

export type AttributeRequest = Schema.Schema.Type<typeof AttributeRequestSchema>

export const AttributeValSchema = Schema.Struct({
  spec_id: Schema.Number.check(Schema.isInt()),
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4096, {
      expected: 'a string of at most 4096 characters',
    }),
  ),
})

export type AttributeVal = Schema.Schema.Type<typeof AttributeValSchema>

export const AttributeValRequestSchema = Schema.Struct({
  spec_id: Schema.Number.check(Schema.isInt()),
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4096, {
      expected: 'a string of at most 4096 characters',
    }),
  ),
})

export type AttributeValRequest = Schema.Schema.Type<typeof AttributeValRequestSchema>

export const BasicOrganizationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  ),
})

export type BasicOrganization = Schema.Schema.Type<typeof BasicOrganizationSchema>

export const BasicUserRequestSchema = Schema.Struct({
  username: Schema.String.check(
    Schema.isPattern(/^[\w.@+-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ).annotate({
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type BasicUserRequest = Schema.Schema.Type<typeof BasicUserRequestSchema>

export const BlankEnumSchema = Schema.Literal('')

export type BlankEnum = Schema.Schema.Type<typeof BlankEnumSchema>

export const ChapterMetadataSchema = Schema.Struct({ title: Schema.optionalKey(Schema.String) })

export type ChapterMetadata = Schema.Schema.Type<typeof ChapterMetadataSchema>

export const ChapterSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  start: Schema.Number.check(Schema.isInt()),
  stop: Schema.Number.check(Schema.isInt()),
  metadata: ChapterMetadataSchema,
})

export type Chapter = Schema.Schema.Type<typeof ChapterSchema>

export const ChunkTypeSchema = Schema.Literals(['video', 'imageset', 'audio_mp3']).annotate({
  description: '* `video` - VIDEO\n* `imageset` - IMAGESET\n* `audio_mp3` - AUDIO_MP3',
})

export type ChunkType = Schema.Schema.Type<typeof ChunkTypeSchema>

export const EventSchema = Schema.Struct({
  scope: Schema.String,
  obj_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  obj_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  obj_val: Schema.optionalKey(Schema.NullOr(Schema.String)),
  source: Schema.optionalKey(Schema.NullOr(Schema.String)),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  duration: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  task_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  job_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  user_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  user_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  user_email: Schema.optionalKey(Schema.NullOr(Schema.String)),
  org_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  org_slug: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payload: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ClientEventsSchema = Schema.Struct({
  events: Schema.Array(EventSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ClientEvents = Schema.Schema.Type<typeof ClientEventsSchema>

export const EventRequestSchema = Schema.Struct({
  scope: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  obj_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  obj_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  obj_val: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  source: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  duration: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  task_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  job_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  user_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  user_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  user_email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  org_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  org_slug: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  payload: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type EventRequest = Schema.Schema.Type<typeof EventRequestSchema>

export const ClientEventsRequestSchema = Schema.Struct({
  events: Schema.Array(EventRequestSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  previous_event: Schema.optionalKey(
    Schema.NullOr(EventRequestSchema).annotate({ writeOnly: true }),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ClientEventsRequest = Schema.Schema.Type<typeof ClientEventsRequestSchema>

export const FileInfoTypeEnumSchema = Schema.Literals(['REG', 'DIR']).annotate({
  description: '* `REG` - REG\n* `DIR` - DIR',
})

export type FileInfoTypeEnum = Schema.Schema.Type<typeof FileInfoTypeEnumSchema>

export const FileInfoSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
  type: FileInfoTypeEnumSchema,
  mime_type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
})

export type FileInfo = Schema.Schema.Type<typeof FileInfoSchema>

export const CloudStorageContentSchema = Schema.Struct({
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'This token is used to continue listing files in the bucket.',
    }),
  ),
  content: Schema.Array(FileInfoSchema),
})

export type CloudStorageContent = Schema.Schema.Type<typeof CloudStorageContentSchema>

export const ProviderTypeEnumSchema = Schema.Literals([
  'AWS_S3_BUCKET',
  'AZURE_CONTAINER',
  'GOOGLE_CLOUD_STORAGE',
]).annotate({
  description:
    '* `AWS_S3_BUCKET` - Amazon S3\n* `AZURE_CONTAINER` - Azure Blob Storage\n* `GOOGLE_CLOUD_STORAGE` - Google Cloud Storage',
})

export type ProviderTypeEnum = Schema.Schema.Type<typeof ProviderTypeEnumSchema>

export const CredentialsTypeEnumSchema = Schema.Literals([
  'KEY_SECRET_KEY_PAIR',
  'ACCOUNT_NAME_TOKEN_PAIR',
  'KEY_FILE_PATH',
  'ANONYMOUS_ACCESS',
  'CONNECTION_STRING',
]).annotate({
  description:
    '* `KEY_SECRET_KEY_PAIR` - KEY_SECRET_KEY_PAIR\n* `ACCOUNT_NAME_TOKEN_PAIR` - ACCOUNT_NAME_TOKEN_PAIR\n* `KEY_FILE_PATH` - KEY_FILE_PATH\n* `ANONYMOUS_ACCESS` - ANONYMOUS_ACCESS\n* `CONNECTION_STRING` - CONNECTION_STRING',
})

export type CredentialsTypeEnum = Schema.Schema.Type<typeof CredentialsTypeEnumSchema>

export const CloudStorageReadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  owner: Schema.optionalKey(Schema.NullOr(BasicUserSchema)),
  manifests: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  provider_type: ProviderTypeEnumSchema,
  resource: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 222, {
      expected: 'a string of at most 222 characters',
    }),
  ),
  display_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 63, {
      expected: 'a string of at most 63 characters',
    }),
  ),
  credentials_type: CredentialsTypeEnumSchema,
  specific_attributes: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
})

export type CloudStorageRead = Schema.Schema.Type<typeof CloudStorageReadSchema>

export const CloudStorageWriteRequestSchema = Schema.Struct({
  provider_type: ProviderTypeEnumSchema,
  resource: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 222, {
      expected: 'a string of at most 222 characters',
    }),
  ),
  display_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 63, {
      expected: 'a string of at most 63 characters',
    }),
  ),
  owner: Schema.optionalKey(BasicUserRequestSchema),
  credentials_type: CredentialsTypeEnumSchema,
  session_token: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 440, {
        expected: 'a string of at most 440 characters',
      }),
    ),
  ),
  account_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 24, {
        expected: 'a string of at most 24 characters',
      }),
    ),
  ),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  secret_key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  connection_string: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
  key_file: Schema.optionalKey(Schema.instanceOf(File)),
  specific_attributes: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  manifests: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
})

export type CloudStorageWriteRequest = Schema.Schema.Type<typeof CloudStorageWriteRequestSchema>

export const CommentReadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  issue: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  owner: Schema.optionalKey(Schema.NullOr(BasicUserSchema)),
  message: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type CommentRead = Schema.Schema.Type<typeof CommentReadSchema>

export const CommentWriteRequestSchema = Schema.Struct({
  issue: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type CommentWriteRequest = Schema.Schema.Type<typeof CommentWriteRequestSchema>

export const CommentsSummarySchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type CommentsSummary = Schema.Schema.Type<typeof CommentsSummarySchema>

export const ConsensusMergeCreateRequestSchema = Schema.Struct({
  task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ writeOnly: true })),
  job_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ writeOnly: true })),
})

export type ConsensusMergeCreateRequest = Schema.Schema.Type<
  typeof ConsensusMergeCreateRequestSchema
>

export const ConsensusSettingsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  iou_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
      description: 'Pairwise annotation matching IoU threshold',
    }),
  ),
})

export type ConsensusSettings = Schema.Schema.Type<typeof ConsensusSettingsSchema>

export const CreatedViaEnumSchema = Schema.Literals([
  'registration',
  'social',
  'sso',
  'ldap',
  'invitation',
]).annotate({
  description:
    '* `registration` - Registration\n* `social` - Social\n* `sso` - SSO\n* `ldap` - LDAP\n* `invitation` - Invitation',
})

export type CreatedViaEnum = Schema.Schema.Type<typeof CreatedViaEnumSchema>

export const CvatUsageReasonEnumSchema = Schema.Literals([
  'work_project',
  'academic_research',
  'teaching_or_coursework',
  'personal_project',
]).annotate({
  description:
    '* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
})

export type CvatUsageReasonEnum = Schema.Schema.Type<typeof CvatUsageReasonEnumSchema>

export const FileMetadataTypeEnumSchema = Schema.Literal('file').annotate({
  description: '* `file` - file',
})

export type FileMetadataTypeEnum = Schema.Schema.Type<typeof FileMetadataTypeEnumSchema>

export const FileMetadataSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
  type: FileMetadataTypeEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('file'))),
})

export type FileMetadata = Schema.Schema.Type<typeof FileMetadataSchema>

export const RelatedImageMetadataTypeEnumSchema = Schema.Literal('related_image').annotate({
  description: '* `related_image` - related_image',
})

export type RelatedImageMetadataTypeEnum = Schema.Schema.Type<
  typeof RelatedImageMetadataTypeEnumSchema
>

export const RelatedImageMetadataSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
  type: RelatedImageMetadataTypeEnumSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('related_image')),
  ),
  intrinsic_matrix: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(3, 3))).check(
      Schema.isBetweenLength(3, 3),
    ),
  ),
  extrinsic_matrix: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(4, 4))).check(
      Schema.isBetweenLength(3, 3),
    ),
  ),
})

export type RelatedImageMetadata = Schema.Schema.Type<typeof RelatedImageMetadataSchema>

export const RelatedFileMetadataSchema = Schema.Union([
  (() => {
    const M0 = FileMetadataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('file') })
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
    const M0 = RelatedImageMetadataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('related_image') })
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

export type RelatedFileMetadata = Schema.Schema.Type<typeof RelatedFileMetadataSchema>

export const FrameMetaSchema = Schema.Struct({
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
  related_files: Schema.Number.check(Schema.isInt()),
  related_files_metadata: Schema.optionalKey(
    Schema.Array(RelatedFileMetadataSchema).annotate({
      description: 'It is only included in job "meta" responses.',
    }),
  ),
  has_related_context: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
})

export type FrameMeta = Schema.Schema.Type<typeof FrameMetaSchema>

export const StorageTypeSchema = Schema.Literals(['cloud_storage', 'local', 'share']).annotate({
  description: '* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL\n* `share` - SHARE',
})

export type StorageType = Schema.Schema.Type<typeof StorageTypeSchema>

export const DataMetaReadSchema = Schema.Struct({
  chapters: Schema.optionalKey(Schema.NullOr(Schema.Array(ChapterSchema))),
  chunks_updated_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  chunk_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of frames included. Deleted frames do not affect this value.\n',
      readOnly: true,
    }),
  ),
  image_quality: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  start_frame: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  stop_frame: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  frame_filter: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  frames: Schema.NullOr(Schema.Array(FrameMetaSchema)),
  deleted_frames: Schema.Array(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  included_frames: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ).annotate({
      description: 'A list of valid frame ids. The None value means all frames are included.\n',
    }),
  ),
  storage: Schema.optionalKey(StorageTypeSchema.annotate({ readOnly: true })),
  cloud_storage_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
})

export type DataMetaRead = Schema.Schema.Type<typeof DataMetaReadSchema>

export const StorageMethodSchema = Schema.Literals(['cache', 'file_system']).annotate({
  description: '* `cache` - CACHE\n* `file_system` - FILE_SYSTEM',
})

export type StorageMethod = Schema.Schema.Type<typeof StorageMethodSchema>

export const SortingMethodSchema = Schema.Literals([
  'lexicographical',
  'natural',
  'predefined',
  'random',
]).annotate({
  description:
    '* `lexicographical` - LEXICOGRAPHICAL\n* `natural` - NATURAL\n* `predefined` - PREDEFINED\n* `random` - RANDOM',
})

export type SortingMethod = Schema.Schema.Type<typeof SortingMethodSchema>

export const ValidationModeSchema = Schema.Literals(['gt', 'gt_pool']).annotate({
  description: '* `gt` - GT\n* `gt_pool` - GT_POOL',
})

export type ValidationMode = Schema.Schema.Type<typeof ValidationModeSchema>

export const FrameSelectionMethodSchema = Schema.Literals([
  'random_uniform',
  'random_per_job',
  'manual',
]).annotate({
  description:
    '* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
})

export type FrameSelectionMethod = Schema.Schema.Type<typeof FrameSelectionMethodSchema>

export const ValidationParamsRequestSchema = Schema.Struct({
  mode: ValidationModeSchema,
  frame_selection_method: Schema.optionalKey(FrameSelectionMethodSchema),
  random_seed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
    }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description:
        'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
      writeOnly: true,
    }),
  ),
  frame_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
    }),
  ),
  frame_share: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
    }),
  ),
  frames_per_job_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    }),
  ),
  frames_per_job_share: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    }),
  ),
})

export type ValidationParamsRequest = Schema.Schema.Type<typeof ValidationParamsRequestSchema>

export const DataRequestSchema = Schema.Struct({
  chunk_size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'Maximum number of frames per chunk' }),
  ),
  image_quality: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description:
        'Image quality to use during annotation, required for image and video-based tasks',
    }),
  ),
  start_frame: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: 'First frame index' }),
  ),
  stop_frame: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: 'Last frame index' }),
  ),
  frame_filter: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: "Frame filter. The only supported syntax is: 'step=N'" }),
  ),
  client_files: Schema.Array(Schema.instanceOf(File))
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
    }),
  server_files: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
    }),
  remote_files: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
    }),
  use_zip_chunks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
  }),
  server_files_exclude: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
    }),
  cloud_storage_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
      writeOnly: true,
    }),
  ),
  use_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
  }),
  copy_data: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
  }),
  storage_method: Schema.optionalKey(StorageMethodSchema),
  sorting_method: Schema.optionalKey(SortingMethodSchema),
  filename_pattern: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).annotate({
      description:
        'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
    }),
  ),
  job_file_mapping: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ),
    ).annotate({
      description:
        '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
      writeOnly: true,
    }),
  ),
  upload_file_order: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description:
        'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
      writeOnly: true,
    }),
  ),
  validation_params: Schema.optionalKey(Schema.NullOr(ValidationParamsRequestSchema)),
}).annotate({
  description:
    'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
})

export type DataRequest = Schema.Schema.Type<typeof DataRequestSchema>

export const RqIdSchema = Schema.Struct({
  rq_id: Schema.String.annotate({ description: 'Request id' }),
})

export type RqId = Schema.Schema.Type<typeof RqIdSchema>

export const DataResponseSchema = Schema.Union([RqIdSchema, Schema.instanceOf(File)])

export type DataResponse = Schema.Schema.Type<typeof DataResponseSchema>

export const DatasetFileRequestSchema = Schema.Struct({ dataset_file: Schema.instanceOf(File) })

export type DatasetFileRequest = Schema.Schema.Type<typeof DatasetFileRequestSchema>

export const DatasetFormatSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  ext: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  version: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  enabled: Schema.Boolean,
  dimension: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2, {
      expected: 'a string of at most 2 characters',
    }),
  ),
})

export type DatasetFormat = Schema.Schema.Type<typeof DatasetFormatSchema>

export const DatasetFormatsSchema = Schema.Struct({
  importers: Schema.Array(DatasetFormatSchema),
  exporters: Schema.Array(DatasetFormatSchema),
})

export type DatasetFormats = Schema.Schema.Type<typeof DatasetFormatsSchema>

export const EventGroupSchema = Schema.Struct({
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type EventGroup = Schema.Schema.Type<typeof EventGroupSchema>

export const WebhooksEventSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.optionalKey(EventGroupSchema.annotate({ readOnly: true })),
})

export type WebhooksEvent = Schema.Schema.Type<typeof WebhooksEventSchema>

export const EventsSchema = Schema.Struct({
  webhook_type: AllWebhookTypeSchema,
  events: Schema.optionalKey(Schema.Array(WebhooksEventSchema).annotate({ readOnly: true })),
})

export type Events = Schema.Schema.Type<typeof EventsSchema>

export const EventsEnumSchema = Schema.Literals([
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
]).annotate({
  description:
    '* `completed:request[calculate:quality]` - COMPLETED:REQUEST[CALCULATE:QUALITY]\n* `completed:request[create:task]` - COMPLETED:REQUEST[CREATE:TASK]\n* `completed:request[export:annotations]` - COMPLETED:REQUEST[EXPORT:ANNOTATIONS]\n* `completed:request[export:backup]` - COMPLETED:REQUEST[EXPORT:BACKUP]\n* `completed:request[export:dataset]` - COMPLETED:REQUEST[EXPORT:DATASET]\n* `completed:request[merge:job]` - COMPLETED:REQUEST[MERGE:JOB]\n* `completed:request[merge:task]` - COMPLETED:REQUEST[MERGE:TASK]\n* `create:comment` - CREATE:COMMENT\n* `create:invitation` - CREATE:INVITATION\n* `create:issue` - CREATE:ISSUE\n* `create:job` - CREATE:JOB\n* `create:membership` - CREATE:MEMBERSHIP\n* `create:organization` - CREATE:ORGANIZATION\n* `create:project` - CREATE:PROJECT\n* `create:task` - CREATE:TASK\n* `create:user` - CREATE:USER\n* `delete:comment` - DELETE:COMMENT\n* `delete:invitation` - DELETE:INVITATION\n* `delete:issue` - DELETE:ISSUE\n* `delete:job` - DELETE:JOB\n* `delete:membership` - DELETE:MEMBERSHIP\n* `delete:organization` - DELETE:ORGANIZATION\n* `delete:project` - DELETE:PROJECT\n* `delete:task` - DELETE:TASK\n* `delete:user` - DELETE:USER\n* `update:comment` - UPDATE:COMMENT\n* `update:issue` - UPDATE:ISSUE\n* `update:job` - UPDATE:JOB\n* `update:membership` - UPDATE:MEMBERSHIP\n* `update:organization` - UPDATE:ORGANIZATION\n* `update:project` - UPDATE:PROJECT\n* `update:task` - UPDATE:TASK\n* `update:user` - UPDATE:USER',
})

export type EventsEnum = Schema.Schema.Type<typeof EventsEnumSchema>

export const ExtrapolationEnumSchema = Schema.Literal('clamp').annotate({
  description: '* `clamp` - clamp',
})

export type ExtrapolationEnum = Schema.Schema.Type<typeof ExtrapolationEnumSchema>

export const FunctionCallParamsSchema = Schema.Struct({
  id: Schema.NullOr(Schema.String).annotate({ description: 'The name of the function' }),
  task: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The id of the task',
  }),
  job: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The id of the job' }),
  ),
  threshold: Schema.NullOr(Schema.Number),
})

export type FunctionCallParams = Schema.Schema.Type<typeof FunctionCallParamsSchema>

export const FunctionCallSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Request id' }),
  function: FunctionCallParamsSchema,
  status: Schema.NullOr(Schema.String),
  progress: Schema.NullOr(Schema.Number.check(Schema.isInt())).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  enqueued: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  started: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ended: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  exc_info: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type FunctionCall = Schema.Schema.Type<typeof FunctionCallSchema>

export const SublabelMappingEntryRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ),
  ),
})

export type SublabelMappingEntryRequest = Schema.Schema.Type<
  typeof SublabelMappingEntryRequestSchema
>

export const LabelMappingEntryRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  sublabels: Schema.optionalKey(
    Schema.Record(Schema.String, SublabelMappingEntryRequestSchema).annotate({
      description: 'Label mapping for from the model to the task sublabels within a parent label',
    }),
  ),
})

export type LabelMappingEntryRequest = Schema.Schema.Type<typeof LabelMappingEntryRequestSchema>

export const FunctionCallRequestSchema = Schema.Struct({
  function: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The name of the function to execute' }),
  task: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The id of the task to be annotated',
  }),
  job: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the job to be annotated',
    }),
  ),
  max_distance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  threshold: Schema.optionalKey(Schema.Number),
  cleanup: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether existing annotations should be removed',
  }),
  convMaskToPoly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated; use conv_mask_to_poly instead',
      writeOnly: true,
    }),
  ),
  conv_mask_to_poly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Convert mask shapes to polygons' }),
  ),
  mapping: Schema.optionalKey(
    Schema.Record(Schema.String, LabelMappingEntryRequestSchema).annotate({
      description: 'Label mapping from the model to the task labels',
    }),
  ),
  roi: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt()))
      .check(Schema.isBetweenLength(4, 4))
      .annotate({ description: 'Region of interest as [xtl, ytl, xbr, ybr]' }),
  ),
})

export type FunctionCallRequest = Schema.Schema.Type<typeof FunctionCallRequestSchema>

export const GroundTruthJobCreateTypeEnumSchema = Schema.Literal('ground_truth').annotate({
  description: '* `ground_truth` - GROUND_TRUTH',
})

export type GroundTruthJobCreateTypeEnum = Schema.Schema.Type<
  typeof GroundTruthJobCreateTypeEnumSchema
>

export const GroundTruthJobCreateRequestSchema = Schema.Struct({
  assignee: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  type: GroundTruthJobCreateTypeEnumSchema,
  task_id: Schema.Number.check(Schema.isInt()),
  frame_selection_method: Schema.optionalKey(FrameSelectionMethodSchema),
  frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
    }),
  ),
  frame_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The number of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
    }),
  ),
  frame_share: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The share of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
    }),
  ),
  frames_per_job_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The number of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    }),
  ),
  frames_per_job_share: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The share of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    }),
  ),
  random_seed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
    }),
  ),
})

export type GroundTruthJobCreateRequest = Schema.Schema.Type<
  typeof GroundTruthJobCreateRequestSchema
>

export const InputEnumSchema = Schema.Literal('gt.shape_area').annotate({
  description: '* `gt.shape_area` - gt.shape_area',
})

export type InputEnum = Schema.Schema.Type<typeof InputEnumSchema>

export const RoleEnumSchema = Schema.Literals([
  'worker',
  'supervisor',
  'maintainer',
  'owner',
]).annotate({
  description:
    '* `worker` - Worker\n* `supervisor` - Supervisor\n* `maintainer` - Maintainer\n* `owner` - Owner',
})

export type RoleEnum = Schema.Schema.Type<typeof RoleEnumSchema>

export const InvitationReadSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  owner: Schema.NullOr(BasicUserSchema),
  role: RoleEnumSchema,
  user: BasicUserSchema,
  organization: Schema.Number.check(Schema.isInt()),
  expired: Schema.optionalKey(Schema.NullOr(Schema.Boolean).annotate({ readOnly: true })),
  accepted: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  organization_info: BasicOrganizationSchema,
})

export type InvitationRead = Schema.Schema.Type<typeof InvitationReadSchema>

export const InvitationWriteRequestSchema = Schema.Struct({
  role: RoleEnumSchema,
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type InvitationWriteRequest = Schema.Schema.Type<typeof InvitationWriteRequestSchema>

export const IssueReadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  frame: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  position: Schema.Array(Schema.Number),
  job: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  owner: Schema.optionalKey(Schema.NullOr(BasicUserSchema)),
  assignee: Schema.optionalKey(Schema.NullOr(BasicUserSchema)),
  created_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  resolved: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  comments: CommentsSummarySchema,
})

export type IssueRead = Schema.Schema.Type<typeof IssueReadSchema>

export const IssueWriteRequestSchema = Schema.Struct({
  frame: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  position: Schema.Array(Schema.Number),
  job: Schema.Number.check(Schema.isInt()),
  assignee: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  resolved: Schema.optionalKey(Schema.Boolean),
})

export type IssueWriteRequest = Schema.Schema.Type<typeof IssueWriteRequestSchema>

export const IssuesSummarySchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})

export type IssuesSummary = Schema.Schema.Type<typeof IssuesSummarySchema>

export const JobStatusSchema = Schema.Literals(['annotation', 'validation', 'completed']).annotate({
  description:
    '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `completed` - COMPLETED',
})

export type JobStatus = Schema.Schema.Type<typeof JobStatusSchema>

export const JobStageSchema = Schema.Literals(['annotation', 'validation', 'acceptance']).annotate({
  description:
    '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `acceptance` - ACCEPTANCE',
})

export type JobStage = Schema.Schema.Type<typeof JobStageSchema>

export const OperationStatusSchema = Schema.Literals([
  'new',
  'in progress',
  'completed',
  'rejected',
]).annotate({
  description:
    '* `new` - NEW\n* `in progress` - IN_PROGRESS\n* `completed` - COMPLETED\n* `rejected` - REJECTED',
})

export type OperationStatus = Schema.Schema.Type<typeof OperationStatusSchema>

export const LabelsSummarySchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type LabelsSummary = Schema.Schema.Type<typeof LabelsSummarySchema>

export const JobTypeSchema = Schema.Literals(['annotation', 'ground_truth', 'replica']).annotate({
  description:
    '* `annotation` - ANNOTATION\n* `ground_truth` - GROUND_TRUTH\n* `replica` - REPLICA',
})

export type JobType = Schema.Schema.Type<typeof JobTypeSchema>

export const LocationEnumSchema = Schema.Literals(['cloud_storage', 'local']).annotate({
  description: '* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL',
})

export type LocationEnum = Schema.Schema.Type<typeof LocationEnumSchema>

export const StorageSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  location: Schema.optionalKey(LocationEnumSchema),
  cloud_storage_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Storage = Schema.Schema.Type<typeof StorageSchema>

export const JobReadSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  task_name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  project_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  project_name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  assignee: Schema.optionalKey(Schema.NullOr(BasicUserSchema).annotate({ readOnly: true })),
  guide_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  dimension: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mode: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  media_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  bug_tracker: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ).annotate({ readOnly: true }),
  ),
  status: Schema.optionalKey(JobStatusSchema.annotate({ readOnly: true })),
  stage: Schema.optionalKey(JobStageSchema.annotate({ readOnly: true })),
  state: Schema.optionalKey(OperationStatusSchema.annotate({ readOnly: true })),
  frame_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  start_frame: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ readOnly: true }),
  ),
  stop_frame: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ readOnly: true }),
  ),
  data_chunk_size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ readOnly: true }),
  ),
  data_compressed_chunk_type: Schema.optionalKey(ChunkTypeSchema.annotate({ readOnly: true })),
  data_original_chunk_type: Schema.optionalKey(ChunkTypeSchema.annotate({ readOnly: true })),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  issues: IssuesSummarySchema,
  labels: LabelsSummarySchema,
  type: Schema.optionalKey(JobTypeSchema.annotate({ readOnly: true })),
  organization: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  target_storage: Schema.optionalKey(Schema.NullOr(StorageSchema)),
  source_storage: Schema.optionalKey(Schema.NullOr(StorageSchema)),
  assignee_updated_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  parent_job_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  replicas_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type JobRead = Schema.Schema.Type<typeof JobReadSchema>

export const JobValidationLayoutReadSchema = Schema.Struct({
  honeypot_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  honeypot_frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'The list of frame ids for honeypots in the job\n',
    }),
  ),
  honeypot_real_frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'The list of real (validation) frame ids for honeypots in the job\n',
    }),
  ),
})

export type JobValidationLayoutRead = Schema.Schema.Type<typeof JobValidationLayoutReadSchema>

export const ReplicaJobCreateTypeEnumSchema = Schema.Literal('replica').annotate({
  description: '* `replica` - REPLICA',
})

export type ReplicaJobCreateTypeEnum = Schema.Schema.Type<typeof ReplicaJobCreateTypeEnumSchema>

export const ReplicaJobCreateRequestSchema = Schema.Struct({
  assignee: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  type: ReplicaJobCreateTypeEnumSchema,
  task_id: Schema.Number.check(Schema.isInt()),
  parent_job_id: Schema.Number.check(Schema.isInt()),
})

export type ReplicaJobCreateRequest = Schema.Schema.Type<typeof ReplicaJobCreateRequestSchema>

export const JobWriteRequestSchema = Schema.Union([
  (() => {
    const M0 = GroundTruthJobCreateRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('ground_truth') })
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
    const M0 = ReplicaJobCreateRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('replica') })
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

export type JobWriteRequest = Schema.Schema.Type<typeof JobWriteRequestSchema>

export const JobsSummarySchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  completed: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  validation: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type JobsSummary = Schema.Schema.Type<typeof JobsSummarySchema>

export const LabelTypeSchema = Schema.Literals([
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
]).annotate({
  description:
    '* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
})

export type LabelType = Schema.Schema.Type<typeof LabelTypeSchema>

export const SublabelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    }),
  ),
  attributes: Schema.Array(AttributeSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    }),
  type: Schema.optionalKey(
    LabelTypeSchema.annotate({
      description:
        'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
    }),
  ),
  has_parent: Schema.optionalKey(Schema.Boolean),
})

export type Sublabel = Schema.Schema.Type<typeof SublabelSchema>

export const LabelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    }),
  ),
  attributes: Schema.Array(AttributeSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    }),
  type: Schema.optionalKey(
    LabelTypeSchema.annotate({
      description:
        'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
    }),
  ),
  svg: Schema.optionalKey(Schema.String),
  sublabels: Schema.optionalKey(Schema.Array(SublabelSchema)),
  project_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  task_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  parent_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  has_parent: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
})

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const LabeledImageSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  attributes: Schema.Array(AttributeValSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
})

export type LabeledImage = Schema.Schema.Type<typeof LabeledImageSchema>

export const SubLabeledShapeSchema = Schema.Struct({
  type: ShapeTypeSchema,
  occluded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  outside: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  z_order: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  rotation: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(360),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  points: Schema.optionalKey(Schema.Array(Schema.Number)),
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  attributes: Schema.Array(AttributeValSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  score: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
})

export type SubLabeledShape = Schema.Schema.Type<typeof SubLabeledShapeSchema>

export const LabeledShapeSchema = Schema.Struct({
  type: ShapeTypeSchema,
  occluded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  outside: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  z_order: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  rotation: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(360),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  points: Schema.optionalKey(Schema.Array(Schema.Number)),
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  attributes: Schema.Array(AttributeValSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  score: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  elements: Schema.optionalKey(Schema.Array(SubLabeledShapeSchema)),
})

export type LabeledShape = Schema.Schema.Type<typeof LabeledShapeSchema>

export const TrackedShapeSchema = Schema.Struct({
  type: ShapeTypeSchema,
  occluded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  outside: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  z_order: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  rotation: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(360),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  points: Schema.optionalKey(Schema.Array(Schema.Number)),
  attributes: Schema.Array(AttributeValSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
})

export type TrackedShape = Schema.Schema.Type<typeof TrackedShapeSchema>

export const SubLabeledTrackSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  attributes: Schema.Array(AttributeValSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  shapes: Schema.Array(TrackedShapeSchema),
})

export type SubLabeledTrack = Schema.Schema.Type<typeof SubLabeledTrackSchema>

export const LabeledTrackSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  attributes: Schema.Array(AttributeValSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  shapes: Schema.Array(TrackedShapeSchema),
  elements: Schema.optionalKey(Schema.Array(SubLabeledTrackSchema)),
})

export type LabeledTrack = Schema.Schema.Type<typeof LabeledTrackSchema>

export const LabeledIntervalSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  attributes: Schema.Array(AttributeValSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  score: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  start: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Must be within the task frame bounds.',
  }),
  stop: Schema.NullOr(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ).annotate({
    description: 'Exclusive interval end. May be one greater than the task stop frame.',
  }),
})

export type LabeledInterval = Schema.Schema.Type<typeof LabeledIntervalSchema>

export const LabeledDataSchema = Schema.Struct({
  version: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  tags: Schema.Array(LabeledImageSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  shapes: Schema.Array(LabeledShapeSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  tracks: Schema.Array(LabeledTrackSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  intervals: Schema.Array(LabeledIntervalSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
})

export type LabeledData = Schema.Schema.Type<typeof LabeledDataSchema>

export const LabeledImageRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  attributes: Schema.Array(AttributeValRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
})

export type LabeledImageRequest = Schema.Schema.Type<typeof LabeledImageRequestSchema>

export const SubLabeledShapeRequestSchema = Schema.Struct({
  type: ShapeTypeSchema,
  occluded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  outside: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  z_order: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  rotation: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(360),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  points: Schema.optionalKey(Schema.Array(Schema.Number)),
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  attributes: Schema.Array(AttributeValRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  score: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
})

export type SubLabeledShapeRequest = Schema.Schema.Type<typeof SubLabeledShapeRequestSchema>

export const LabeledShapeRequestSchema = Schema.Struct({
  type: ShapeTypeSchema,
  occluded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  outside: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  z_order: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  rotation: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(360),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  points: Schema.optionalKey(Schema.Array(Schema.Number)),
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  attributes: Schema.Array(AttributeValRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  score: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  elements: Schema.optionalKey(Schema.Array(SubLabeledShapeRequestSchema)),
})

export type LabeledShapeRequest = Schema.Schema.Type<typeof LabeledShapeRequestSchema>

export const TrackedShapeRequestSchema = Schema.Struct({
  type: ShapeTypeSchema,
  occluded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  outside: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  z_order: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  rotation: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(360),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  points: Schema.optionalKey(Schema.Array(Schema.Number)),
  attributes: Schema.Array(AttributeValRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
})

export type TrackedShapeRequest = Schema.Schema.Type<typeof TrackedShapeRequestSchema>

export const SubLabeledTrackRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  attributes: Schema.Array(AttributeValRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  shapes: Schema.Array(TrackedShapeRequestSchema),
})

export type SubLabeledTrackRequest = Schema.Schema.Type<typeof SubLabeledTrackRequestSchema>

export const LabeledTrackRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  frame: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  attributes: Schema.Array(AttributeValRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  shapes: Schema.Array(TrackedShapeRequestSchema),
  elements: Schema.optionalKey(Schema.Array(SubLabeledTrackRequestSchema)),
})

export type LabeledTrackRequest = Schema.Schema.Type<typeof LabeledTrackRequestSchema>

export const LabeledIntervalRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  group: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  source: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('manual'))),
  attributes: Schema.Array(AttributeValRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  score: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  start: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Must be within the task frame bounds.',
  }),
  stop: Schema.NullOr(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ).annotate({
    description: 'Exclusive interval end. May be one greater than the task stop frame.',
  }),
})

export type LabeledIntervalRequest = Schema.Schema.Type<typeof LabeledIntervalRequestSchema>

export const LabeledDataRequestSchema = Schema.Struct({
  version: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  tags: Schema.Array(LabeledImageRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  shapes: Schema.Array(LabeledShapeRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  tracks: Schema.Array(LabeledTrackRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  intervals: Schema.Array(LabeledIntervalRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
})

export type LabeledDataRequest = Schema.Schema.Type<typeof LabeledDataRequestSchema>

export const LoginSerializerExRequestSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type LoginSerializerExRequest = Schema.Schema.Type<typeof LoginSerializerExRequestSchema>

export const MembershipReadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  user: BasicUserSchema,
  organization: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  is_active: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  joined_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  role: Schema.optionalKey(RoleEnumSchema.annotate({ readOnly: true })),
  invitation: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
})

export type MembershipRead = Schema.Schema.Type<typeof MembershipReadSchema>

export const PlannedActivitiesEnumSchema = Schema.Literals([
  'set_up_projects',
  'annotate_data',
  'review_quality',
  'manage_annotators',
  'connect_models',
  'evaluate_for_organization',
]).annotate({
  description:
    '* `set_up_projects` - set_up_projects\n* `annotate_data` - annotate_data\n* `review_quality` - review_quality\n* `manage_annotators` - manage_annotators\n* `connect_models` - connect_models\n* `evaluate_for_organization` - evaluate_for_organization',
})

export type PlannedActivitiesEnum = Schema.Schema.Type<typeof PlannedActivitiesEnumSchema>

export const UserSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  username: Schema.String.check(
    Schema.isPattern(/^[\w.@+-]+$/),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ).annotate({
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  groups: Schema.Array(Schema.String),
  is_staff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Designates whether the user can log into this admin site.',
    }),
  ),
  is_superuser: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Designates that this user has all permissions without explicitly assigning them.',
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    }),
  ),
  last_login: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  date_joined: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  has_analytics_access: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ readOnly: true }),
  ),
  cvat_usage_reason: Schema.optionalKey(
    Schema.Union([CvatUsageReasonEnumSchema, BlankEnumSchema]).annotate({
      description:
        'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
    }),
  ),
  primary_role: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'A predefined role code or custom role text.' }),
  ),
  planned_activities: Schema.optionalKey(
    Schema.Array(PlannedActivitiesEnumSchema)
      .check(Schema.isMaxLength(6))
      .annotate({ description: 'Predefined activity codes selected by the user.' }),
  ),
  data_types: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    )
      .check(Schema.isMaxLength(6))
      .annotate({ description: 'Predefined data type codes and optionally one custom value.' }),
  ),
  discovery_source: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'A predefined discovery source code or custom text.' }),
  ),
  email_verified: Schema.optionalKey(Schema.NullOr(Schema.Boolean).annotate({ readOnly: true })),
  created_via: Schema.optionalKey(
    Schema.NullOr(Schema.Union([CreatedViaEnumSchema, NullEnumSchema])).annotate({
      readOnly: true,
    }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const MetaUserSchema = Schema.Union([UserSchema, BasicUserSchema])

export type MetaUser = Schema.Schema.Type<typeof MetaUserSchema>

export const OnlineFunctionCallRequestSchema = Schema.Struct({
  job: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  task: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type OnlineFunctionCallRequest = Schema.Schema.Type<typeof OnlineFunctionCallRequestSchema>

export const OrganizationReadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  contact: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  owner: Schema.NullOr(BasicUserSchema),
})

export type OrganizationRead = Schema.Schema.Type<typeof OrganizationReadSchema>

export const OrganizationWriteRequestSchema = Schema.Struct({
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 16, {
      expected: 'a string of at most 16 characters',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  contact: Schema.optionalKey(Schema.Unknown),
})

export type OrganizationWriteRequest = Schema.Schema.Type<typeof OrganizationWriteRequestSchema>

export const PaginatedAccessTokenReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(AccessTokenReadSchema),
})

export type PaginatedAccessTokenReadList = Schema.Schema.Type<
  typeof PaginatedAccessTokenReadListSchema
>

export const PaginatedAnnotationConflictListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(AnnotationConflictSchema),
})

export type PaginatedAnnotationConflictList = Schema.Schema.Type<
  typeof PaginatedAnnotationConflictListSchema
>

export const PaginatedCloudStorageReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(CloudStorageReadSchema),
})

export type PaginatedCloudStorageReadList = Schema.Schema.Type<
  typeof PaginatedCloudStorageReadListSchema
>

export const PaginatedCommentReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(CommentReadSchema),
})

export type PaginatedCommentReadList = Schema.Schema.Type<typeof PaginatedCommentReadListSchema>

export const PaginatedConsensusSettingsListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(ConsensusSettingsSchema),
})

export type PaginatedConsensusSettingsList = Schema.Schema.Type<
  typeof PaginatedConsensusSettingsListSchema
>

export const PaginatedInvitationReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(InvitationReadSchema),
})

export type PaginatedInvitationReadList = Schema.Schema.Type<
  typeof PaginatedInvitationReadListSchema
>

export const PaginatedIssueReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(IssueReadSchema),
})

export type PaginatedIssueReadList = Schema.Schema.Type<typeof PaginatedIssueReadListSchema>

export const PaginatedJobReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(JobReadSchema),
})

export type PaginatedJobReadList = Schema.Schema.Type<typeof PaginatedJobReadListSchema>

export const PaginatedLabelListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(LabelSchema),
})

export type PaginatedLabelList = Schema.Schema.Type<typeof PaginatedLabelListSchema>

export const PaginatedMembershipReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(MembershipReadSchema),
})

export type PaginatedMembershipReadList = Schema.Schema.Type<
  typeof PaginatedMembershipReadListSchema
>

export const PaginatedMetaUserListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(MetaUserSchema),
})

export type PaginatedMetaUserList = Schema.Schema.Type<typeof PaginatedMetaUserListSchema>

export const PaginatedOrganizationReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(OrganizationReadSchema),
})

export type PaginatedOrganizationReadList = Schema.Schema.Type<
  typeof PaginatedOrganizationReadListSchema
>

export const TasksSummarySchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type TasksSummary = Schema.Schema.Type<typeof TasksSummarySchema>

export const ProjectReadSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  owner: Schema.optionalKey(Schema.NullOr(BasicUserSchema).annotate({ readOnly: true })),
  assignee: Schema.optionalKey(Schema.NullOr(BasicUserSchema).annotate({ readOnly: true })),
  guide_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  bug_tracker: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  task_subsets: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  status: Schema.optionalKey(JobStatusSchema.annotate({ readOnly: true })),
  dimension: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  organization: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  organization_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  target_storage: Schema.optionalKey(Schema.NullOr(StorageSchema).annotate({ readOnly: true })),
  source_storage: Schema.optionalKey(Schema.NullOr(StorageSchema).annotate({ readOnly: true })),
  tasks: TasksSummarySchema,
  labels: LabelsSummarySchema,
  assignee_updated_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type ProjectRead = Schema.Schema.Type<typeof ProjectReadSchema>

export const PaginatedProjectReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(ProjectReadSchema),
})

export type PaginatedProjectReadList = Schema.Schema.Type<typeof PaginatedProjectReadListSchema>

export const QualityReportTargetSchema = Schema.Literals(['job', 'task', 'project']).annotate({
  description: '* `job` - JOB\n* `task` - TASK\n* `project` - PROJECT',
})

export type QualityReportTarget = Schema.Schema.Type<typeof QualityReportTargetSchema>

export const QualityReportTasksSummarySchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total task count' }),
  custom: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Tasks with individual settings',
  }),
  not_configured: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Tasks with validation not configured',
  }),
  excluded: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Tasks excluded by filters',
  }),
  included: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Included task count = total - custom - non_configured - excluded',
  }),
  completed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Tasks with all enabled requirements met',
  }),
})

export type QualityReportTasksSummary = Schema.Schema.Type<typeof QualityReportTasksSummarySchema>

export const QualityReportJobsSummarySchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Non-GT jobs in included tasks',
  }),
  excluded: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Jobs excluded by filters',
  }),
  not_checkable: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Included jobs without validation frames',
  }),
  included: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Included job count = total - excluded',
  }),
  completed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Jobs with all enabled requirements met',
  }),
})

export type QualityReportJobsSummary = Schema.Schema.Type<typeof QualityReportJobsSummarySchema>

export const QualityTargetMetricSchema = Schema.Literals([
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
]).annotate({
  description:
    '* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
})

export type QualityTargetMetric = Schema.Schema.Type<typeof QualityTargetMetricSchema>

export const QualityReportScoreComponentsSchema = Schema.Struct({
  valid_count: Schema.Number.check(Schema.isInt()),
  missing_count: Schema.Number.check(Schema.isInt()),
  extra_count: Schema.Number.check(Schema.isInt()),
})

export type QualityReportScoreComponents = Schema.Schema.Type<
  typeof QualityReportScoreComponentsSchema
>

export const QualityReportRequirementCalculationStatusEnumSchema = Schema.Literals([
  'computed',
  'not_computed',
]).annotate({ description: '* `computed` - computed\n* `not_computed` - not_computed' })

export type QualityReportRequirementCalculationStatusEnum = Schema.Schema.Type<
  typeof QualityReportRequirementCalculationStatusEnumSchema
>

export const ReasonEnumSchema = Schema.Literals([
  'no_annotations',
  'filter_no_matches',
  'required_attributes_missing',
]).annotate({
  description:
    '* `no_annotations` - no_annotations\n* `filter_no_matches` - filter_no_matches\n* `required_attributes_missing` - required_attributes_missing',
})

export type ReasonEnum = Schema.Schema.Type<typeof ReasonEnumSchema>

export const QualityReportRequirementCalculationSchema = Schema.Struct({
  status: QualityReportRequirementCalculationStatusEnumSchema,
  reason: Schema.optionalKey(Schema.NullOr(Schema.Union([ReasonEnumSchema, NullEnumSchema]))),
})

export type QualityReportRequirementCalculation = Schema.Schema.Type<
  typeof QualityReportRequirementCalculationSchema
>

export const QualityReportRequirementSummaryItemSchema = Schema.Struct({
  requirement_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  name: Schema.String,
  metric: QualityTargetMetricSchema,
  score: Schema.NullOr(Schema.Number),
  score_components: QualityReportScoreComponentsSchema,
  calculation: QualityReportRequirementCalculationSchema,
  threshold: Schema.Number,
})

export type QualityReportRequirementSummaryItem = Schema.Schema.Type<
  typeof QualityReportRequirementSummaryItemSchema
>

export const QualityReportRequirementsSummarySchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt()),
  enabled: Schema.Number.check(Schema.isInt()),
  completed: Schema.Number.check(Schema.isInt()),
  not_computed: Schema.Number.check(Schema.isInt()),
  items: Schema.Array(QualityReportRequirementSummaryItemSchema),
})

export type QualityReportRequirementsSummary = Schema.Schema.Type<
  typeof QualityReportRequirementsSummarySchema
>

export const QualityReportSummarySchema = Schema.Struct({
  total_frames: Schema.Number.check(Schema.isInt()),
  validation_frames: Schema.Number.check(Schema.isInt()),
  validation_frame_share: Schema.Number,
  conflict_count: Schema.Number.check(Schema.isInt()),
  error_count: Schema.Number.check(Schema.isInt()),
  conflicts_by_type: Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
  tasks: Schema.optionalKey(
    QualityReportTasksSummarySchema.annotate({ description: 'Included only in project reports' }),
  ),
  jobs: Schema.optionalKey(
    QualityReportJobsSummarySchema.annotate({
      description: 'Included only in task and project reports',
    }),
  ),
  requirements: Schema.optionalKey(QualityReportRequirementsSummarySchema),
})

export type QualityReportSummary = Schema.Schema.Type<typeof QualityReportSummarySchema>

export const QualityReportSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  job_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  task_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  project_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  parent_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  target: QualityReportTargetSchema,
  summary: QualityReportSummarySchema,
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  target_last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  gt_last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  assignee: Schema.optionalKey(Schema.NullOr(BasicUserSchema).annotate({ readOnly: true })),
})

export type QualityReport = Schema.Schema.Type<typeof QualityReportSchema>

export const PaginatedQualityReportListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(QualityReportSchema),
})

export type PaginatedQualityReportList = Schema.Schema.Type<typeof PaginatedQualityReportListSchema>

export const SimilarityMetricEnumSchema = Schema.Literals([
  'iou',
  'oks',
  'boundary_f',
  'equality',
]).annotate({
  description: '* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality',
})

export type SimilarityMetricEnum = Schema.Schema.Type<typeof SimilarityMetricEnumSchema>

export const SimilarityThresholdPolicyTypeEnumSchema = Schema.Literal('iou').annotate({
  description: '* `iou` - iou',
})

export type SimilarityThresholdPolicyTypeEnum = Schema.Schema.Type<
  typeof SimilarityThresholdPolicyTypeEnumSchema
>

export const SimilarityThresholdPolicyModeEnumSchema = Schema.Literals([
  'constant',
  'linear',
]).annotate({ description: '* `constant` - constant\n* `linear` - linear' })

export type SimilarityThresholdPolicyModeEnum = Schema.Schema.Type<
  typeof SimilarityThresholdPolicyModeEnumSchema
>

export const ThresholdPolicyPointSchema = Schema.Struct({
  x: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Finite GT shape area in px², strictly greater than zero.',
  }),
  y: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
})

export type ThresholdPolicyPoint = Schema.Schema.Type<typeof ThresholdPolicyPointSchema>

export const SimilarityThresholdPolicySchema = Schema.Struct({
  type: Schema.optionalKey(
    SimilarityThresholdPolicyTypeEnumSchema.annotate({
      description:
        'Threshold type. Omitted type is accepted as IoU for compatibility; responses always include it.\n\n* `iou` - iou',
    }),
  ),
  mode: SimilarityThresholdPolicyModeEnumSchema,
  value: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
  ),
  input: Schema.optionalKey(InputEnumSchema),
  extrapolation: Schema.optionalKey(ExtrapolationEnumSchema),
  points: Schema.optionalKey(
    Schema.Array(ThresholdPolicyPointSchema).annotate({
      description: 'Required in linear mode: 2-200 points sorted by unique positive GT area.',
    }),
  ),
}).annotate({
  description:
    'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
})

export type SimilarityThresholdPolicy = Schema.Schema.Type<typeof SimilarityThresholdPolicySchema>

export const QualityPointSizeBaseSchema = Schema.Literals([
  'image_size',
  'group_bbox_size',
]).annotate({ description: '* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE' })

export type QualityPointSizeBase = Schema.Schema.Type<typeof QualityPointSizeBaseSchema>

export const QualityRequirementListItemSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  settings_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  task_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  project_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  is_base: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  sort_order: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  filter: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  annotation_type: Schema.optionalKey(
    Schema.NullOr(Schema.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  metric: Schema.optionalKey(
    Schema.NullOr(Schema.Union([QualityTargetMetricSchema, NullEnumSchema])).annotate({
      description:
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    }),
  ),
  required_score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'Defines the minimal quality requirements in terms of the selected target metric.',
    }),
  ),
  parent_requirement: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The parent requirement. Child requirements inherit comparison settings from it.',
    }),
  ),
  similarity_metric: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    }),
  ),
  iou_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
        SimilarityThresholdPolicySchema,
      ]),
    ).annotate({
      description:
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    }),
  ),
  oks_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    }),
  ),
  boundary_f_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  boundary_f_tolerance: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  point_size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    }),
  ),
  point_size_base: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    }),
  ),
  line_thickness: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    }),
  ),
  match_orientation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Enables or disables polyline orientation comparison',
    }),
  ),
  line_orientation_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    }),
  ),
  match_groups: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    }),
  ),
  group_match_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    }),
  ),
  check_covered_annotations: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
    }),
  ),
  object_visibility_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    }),
  ),
  panoptic_comparison: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Use only the visible part of the masks and polygons in comparisons\n',
    }),
  ),
  attribute_comparison: Schema.optionalKey(
    Schema.NullOr(AttributeComparisonSchema).annotate({
      description:
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    }),
  ),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type QualityRequirementListItem = Schema.Schema.Type<typeof QualityRequirementListItemSchema>

export const PaginatedQualityRequirementListItemListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(QualityRequirementListItemSchema),
})

export type PaginatedQualityRequirementListItemList = Schema.Schema.Type<
  typeof PaginatedQualityRequirementListItemListSchema
>

export const QualitySettingsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  task_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  job_filter: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    }),
  ),
  inherit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
    }),
  ),
  max_validations_per_job: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
    }),
  ),
  requirements: Schema.optionalKey(Schema.Array(QualityRequirementListItemSchema)),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type QualitySettings = Schema.Schema.Type<typeof QualitySettingsSchema>

export const PaginatedQualitySettingsListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(QualitySettingsSchema),
})

export type PaginatedQualitySettingsList = Schema.Schema.Type<
  typeof PaginatedQualitySettingsListSchema
>

export const RequestStatusSchema = Schema.Literals([
  'queued',
  'started',
  'failed',
  'finished',
]).annotate({
  description:
    '* `queued` - Queued\n* `started` - Started\n* `failed` - Failed\n* `finished` - Finished',
})

export type RequestStatus = Schema.Schema.Type<typeof RequestStatusSchema>

export const RequestDataOperationSchema = Schema.Struct({
  type: Schema.String,
  target: Schema.String,
  project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  task_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  job_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  org_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  format: Schema.optionalKey(Schema.NullOr(Schema.String)),
  function_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lightweight: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
})

export type RequestDataOperation = Schema.Schema.Type<typeof RequestDataOperationSchema>

export const UserIdentifiersSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  username: Schema.String.check(
    Schema.isPattern(/^[\w.@+-]+$/),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ).annotate({
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
})

export type UserIdentifiers = Schema.Schema.Type<typeof UserIdentifiersSchema>

export const RequestSchema = Schema.Struct({
  status: RequestStatusSchema,
  message: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.String,
  operation: RequestDataOperationSchema,
  progress: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({ readOnly: true }),
  ),
  created_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  started_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  finished_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  expiry_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  owner: Schema.optionalKey(UserIdentifiersSchema.annotate({ readOnly: true })),
  result_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  result_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const PaginatedRequestListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(RequestSchema),
})

export type PaginatedRequestList = Schema.Schema.Type<typeof PaginatedRequestListSchema>

export const TaskReadSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  project_name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  owner: Schema.optionalKey(Schema.NullOr(BasicUserSchema)),
  assignee: Schema.optionalKey(Schema.NullOr(BasicUserSchema)),
  bug_tracker: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  overlap: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  segment_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  initial_replicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  status: Schema.optionalKey(JobStatusSchema.annotate({ readOnly: true })),
  data_chunk_size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ readOnly: true }),
  ),
  data_original_chunk_type: Schema.optionalKey(ChunkTypeSchema.annotate({ readOnly: true })),
  data_compressed_chunk_type: Schema.optionalKey(ChunkTypeSchema.annotate({ readOnly: true })),
  data_cloud_storage_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  guide_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ readOnly: true }),
  ),
  image_quality: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ).annotate({ readOnly: true }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  dimension: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mode: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  media_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  subset: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  organization_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  organization: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  target_storage: Schema.optionalKey(Schema.NullOr(StorageSchema)),
  source_storage: Schema.optionalKey(Schema.NullOr(StorageSchema)),
  jobs: JobsSummarySchema,
  labels: LabelsSummarySchema,
  assignee_updated_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  validation_mode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Describes how the task validation is performed. Configured at task creation',
    }),
  ),
})

export type TaskRead = Schema.Schema.Type<typeof TaskReadSchema>

export const PaginatedTaskReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(TaskReadSchema),
})

export type PaginatedTaskReadList = Schema.Schema.Type<typeof PaginatedTaskReadListSchema>

export const UserGrowthDataSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  owner: Schema.optionalKey(BasicUserSchema.annotate({ readOnly: true })),
  github_prompt_shown: Schema.optionalKey(Schema.Boolean),
  github_prompt_support_clicked: Schema.optionalKey(Schema.Boolean),
  github_prompt_enabled: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  promotion_notifications_allowed: Schema.optionalKey(Schema.Boolean),
})

export type UserGrowthData = Schema.Schema.Type<typeof UserGrowthDataSchema>

export const PaginatedUserGrowthDataListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(UserGrowthDataSchema),
})

export type PaginatedUserGrowthDataList = Schema.Schema.Type<
  typeof PaginatedUserGrowthDataListSchema
>

export const WebhookDeliveryReadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  webhook_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  event: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  status_code: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  redelivery: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  attempt: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  request_duration: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  changed_fields: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaDeprecated: true, readOnly: true }),
  ),
  request: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  response: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
})

export type WebhookDeliveryRead = Schema.Schema.Type<typeof WebhookDeliveryReadSchema>

export const PaginatedWebhookDeliveryReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(WebhookDeliveryReadSchema),
})

export type PaginatedWebhookDeliveryReadList = Schema.Schema.Type<
  typeof PaginatedWebhookDeliveryReadListSchema
>

export const WebhookTypeSchema = Schema.Literals(['organization', 'project', 'server']).annotate({
  description: '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER',
})

export type WebhookType = Schema.Schema.Type<typeof WebhookTypeSchema>

export const WebhookContentTypeSchema = Schema.Literal('application/json').annotate({
  description: '* `application/json` - JSON',
})

export type WebhookContentType = Schema.Schema.Type<typeof WebhookContentTypeSchema>

export const WebhookReadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  target_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: WebhookTypeSchema,
  content_type: WebhookContentTypeSchema,
  is_active: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  enable_ssl: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  owner: Schema.optionalKey(Schema.NullOr(BasicUserSchema).annotate({ readOnly: true })),
  project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  organization: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  events: Schema.optionalKey(Schema.Array(EventsEnumSchema).annotate({ readOnly: true })),
  last_status: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_delivery_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type WebhookRead = Schema.Schema.Type<typeof WebhookReadSchema>

export const PaginatedWebhookReadListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=4'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?page=2'],
    }),
  ),
  results: Schema.Array(WebhookReadSchema),
})

export type PaginatedWebhookReadList = Schema.Schema.Type<typeof PaginatedWebhookReadListSchema>

export const PasswordChangeRequestSchema = Schema.Struct({
  old_password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ writeOnly: true }),
  new_password1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ writeOnly: true }),
  new_password2: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ writeOnly: true }),
})

export type PasswordChangeRequest = Schema.Schema.Type<typeof PasswordChangeRequestSchema>

export const PasswordResetConfirmRequestSchema = Schema.Struct({
  new_password1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ writeOnly: true }),
  new_password2: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ writeOnly: true }),
  uid: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  token: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
}).annotate({ description: 'Serializer for confirming a password reset attempt.' })

export type PasswordResetConfirmRequest = Schema.Schema.Type<
  typeof PasswordResetConfirmRequestSchema
>

export const PasswordResetSerializerExRequestSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
}).annotate({ description: 'Serializer for requesting a password reset e-mail.' })

export type PasswordResetSerializerExRequest = Schema.Schema.Type<
  typeof PasswordResetSerializerExRequestSchema
>

export const PatchedAccessTokenWriteRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: "A free-form name for the token. Doesn't have to be unique" }),
  ),
  expiry_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
    }),
  ),
  read_only: Schema.optionalKey(Schema.Boolean),
})

export type PatchedAccessTokenWriteRequest = Schema.Schema.Type<
  typeof PatchedAccessTokenWriteRequestSchema
>

export const PatchedAnnotationGuideWriteRequestSchema = Schema.Struct({
  task_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  markdown: Schema.optionalKey(Schema.String),
})

export type PatchedAnnotationGuideWriteRequest = Schema.Schema.Type<
  typeof PatchedAnnotationGuideWriteRequestSchema
>

export const PatchedCloudStorageWriteRequestSchema = Schema.Struct({
  provider_type: Schema.optionalKey(ProviderTypeEnumSchema),
  resource: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 222, {
        expected: 'a string of at most 222 characters',
      }),
    ),
  ),
  display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 63, {
        expected: 'a string of at most 63 characters',
      }),
    ),
  ),
  owner: Schema.optionalKey(BasicUserRequestSchema),
  credentials_type: Schema.optionalKey(CredentialsTypeEnumSchema),
  session_token: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 440, {
        expected: 'a string of at most 440 characters',
      }),
    ),
  ),
  account_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 24, {
        expected: 'a string of at most 24 characters',
      }),
    ),
  ),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  secret_key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  connection_string: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
  key_file: Schema.optionalKey(Schema.instanceOf(File)),
  specific_attributes: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  manifests: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
})

export type PatchedCloudStorageWriteRequest = Schema.Schema.Type<
  typeof PatchedCloudStorageWriteRequestSchema
>

export const PatchedCommentWriteRequestSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type PatchedCommentWriteRequest = Schema.Schema.Type<typeof PatchedCommentWriteRequestSchema>

export const PatchedConsensusSettingsRequestSchema = Schema.Struct({
  iou_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
      description: 'Pairwise annotation matching IoU threshold',
    }),
  ),
})

export type PatchedConsensusSettingsRequest = Schema.Schema.Type<
  typeof PatchedConsensusSettingsRequestSchema
>

export const PatchedDataMetaWriteRequestSchema = Schema.Struct({
  deleted_frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  cloud_storage_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PatchedDataMetaWriteRequest = Schema.Schema.Type<
  typeof PatchedDataMetaWriteRequestSchema
>

export const PatchedIssueWriteRequestSchema = Schema.Struct({
  position: Schema.optionalKey(Schema.Array(Schema.Number)),
  assignee: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  resolved: Schema.optionalKey(Schema.Boolean),
})

export type PatchedIssueWriteRequest = Schema.Schema.Type<typeof PatchedIssueWriteRequestSchema>

export const PatchedJobDataMetaWriteRequestSchema = Schema.Struct({
  deleted_frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
})

export type PatchedJobDataMetaWriteRequest = Schema.Schema.Type<
  typeof PatchedJobDataMetaWriteRequestSchema
>

export const PatchedJobValidationLayoutWriteRequestSchema = Schema.Struct({
  frame_selection_method: Schema.optionalKey(
    FrameSelectionMethodSchema.annotate({
      description:
        'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
    }),
  ),
  honeypot_real_frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
    }),
  ),
})

export type PatchedJobValidationLayoutWriteRequest = Schema.Schema.Type<
  typeof PatchedJobValidationLayoutWriteRequestSchema
>

export const PatchedJobWriteRequestSchema = Schema.Struct({
  assignee: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  stage: Schema.optionalKey(JobStageSchema),
  state: Schema.optionalKey(OperationStatusSchema),
})

export type PatchedJobWriteRequest = Schema.Schema.Type<typeof PatchedJobWriteRequestSchema>

export const SublabelRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    }),
  ),
  attributes: Schema.Array(AttributeRequestSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    }),
  type: Schema.optionalKey(
    LabelTypeSchema.annotate({
      description:
        'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
    }),
  ),
  has_parent: Schema.optionalKey(Schema.Boolean),
})

export type SublabelRequest = Schema.Schema.Type<typeof SublabelRequestSchema>

export const PatchedLabelRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    }),
  ),
  attributes: Schema.Array(AttributeRequestSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    }),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Delete the label. Only applicable in the PATCH methods of a project or a task.',
      writeOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    LabelTypeSchema.annotate({
      description:
        'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
    }),
  ),
  svg: Schema.optionalKey(Schema.String),
  sublabels: Schema.optionalKey(Schema.Array(SublabelRequestSchema)),
})

export type PatchedLabelRequest = Schema.Schema.Type<typeof PatchedLabelRequestSchema>

export const PatchedLabeledDataRequestSchema = Schema.Struct({
  version: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  tags: Schema.Array(LabeledImageRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  shapes: Schema.Array(LabeledShapeRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  tracks: Schema.Array(LabeledTrackRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  intervals: Schema.Array(LabeledIntervalRequestSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
})

export type PatchedLabeledDataRequest = Schema.Schema.Type<typeof PatchedLabeledDataRequestSchema>

export const PatchedMembershipWriteRequestSchema = Schema.Struct({
  role: Schema.optionalKey(RoleEnumSchema),
})

export type PatchedMembershipWriteRequest = Schema.Schema.Type<
  typeof PatchedMembershipWriteRequestSchema
>

export const PatchedOrganizationWriteRequestSchema = Schema.Struct({
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  contact: Schema.optionalKey(Schema.Unknown),
})

export type PatchedOrganizationWriteRequest = Schema.Schema.Type<
  typeof PatchedOrganizationWriteRequestSchema
>

export const StorageRequestSchema = Schema.Struct({
  location: Schema.optionalKey(LocationEnumSchema),
  cloud_storage_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type StorageRequest = Schema.Schema.Type<typeof StorageRequestSchema>

export const PatchedProjectWriteRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  labels: Schema.Array(PatchedLabelRequestSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ writeOnly: true }),
  owner_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
  ),
  assignee_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
  ),
  bug_tracker: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ),
  target_storage: Schema.optionalKey(StorageRequestSchema.annotate({ writeOnly: true })),
  source_storage: Schema.optionalKey(StorageRequestSchema.annotate({ writeOnly: true })),
  organization_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
  ),
})

export type PatchedProjectWriteRequest = Schema.Schema.Type<typeof PatchedProjectWriteRequestSchema>

export const ThresholdPolicyPointRequestSchema = Schema.Struct({
  x: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Finite GT shape area in px², strictly greater than zero.',
  }),
  y: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
})

export type ThresholdPolicyPointRequest = Schema.Schema.Type<
  typeof ThresholdPolicyPointRequestSchema
>

export const SimilarityThresholdPolicyRequestSchema = Schema.Struct({
  type: Schema.optionalKey(
    SimilarityThresholdPolicyTypeEnumSchema.annotate({
      description:
        'Threshold type. Omitted type is accepted as IoU for compatibility; responses always include it.\n\n* `iou` - iou',
    }),
  ),
  mode: SimilarityThresholdPolicyModeEnumSchema,
  value: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
  ),
  input: Schema.optionalKey(InputEnumSchema),
  extrapolation: Schema.optionalKey(ExtrapolationEnumSchema),
  points: Schema.optionalKey(
    Schema.Array(ThresholdPolicyPointRequestSchema).annotate({
      description: 'Required in linear mode: 2-200 points sorted by unique positive GT area.',
    }),
  ),
}).annotate({
  description:
    'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
})

export type SimilarityThresholdPolicyRequest = Schema.Schema.Type<
  typeof SimilarityThresholdPolicyRequestSchema
>

export const PatchedQualityRequirementRequestSchema = Schema.Struct({
  settings_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  sort_order: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  filter: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  annotation_type: Schema.optionalKey(
    Schema.NullOr(Schema.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  metric: Schema.optionalKey(
    Schema.NullOr(Schema.Union([QualityTargetMetricSchema, NullEnumSchema])).annotate({
      description:
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    }),
  ),
  required_score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'Defines the minimal quality requirements in terms of the selected target metric.',
    }),
  ),
  parent_requirement: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The parent requirement. Child requirements inherit comparison settings from it.',
    }),
  ),
  similarity_metric: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    }),
  ),
  iou_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
        SimilarityThresholdPolicyRequestSchema,
      ]),
    ).annotate({
      description:
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    }),
  ),
  oks_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    }),
  ),
  boundary_f_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  boundary_f_tolerance: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  point_size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    }),
  ),
  point_size_base: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    }),
  ),
  line_thickness: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    }),
  ),
  match_orientation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Enables or disables polyline orientation comparison',
    }),
  ),
  line_orientation_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    }),
  ),
  match_groups: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    }),
  ),
  group_match_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    }),
  ),
  check_covered_annotations: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
    }),
  ),
  object_visibility_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    }),
  ),
  panoptic_comparison: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Use only the visible part of the masks and polygons in comparisons\n',
    }),
  ),
  attribute_comparison: Schema.optionalKey(
    Schema.NullOr(AttributeComparisonRequestSchema).annotate({
      description:
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    }),
  ),
})

export type PatchedQualityRequirementRequest = Schema.Schema.Type<
  typeof PatchedQualityRequirementRequestSchema
>

export const QualityRequirementListItemRequestSchema = Schema.Struct({
  settings_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  sort_order: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  filter: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  annotation_type: Schema.optionalKey(
    Schema.NullOr(Schema.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  metric: Schema.optionalKey(
    Schema.NullOr(Schema.Union([QualityTargetMetricSchema, NullEnumSchema])).annotate({
      description:
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    }),
  ),
  required_score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'Defines the minimal quality requirements in terms of the selected target metric.',
    }),
  ),
  parent_requirement: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The parent requirement. Child requirements inherit comparison settings from it.',
    }),
  ),
  similarity_metric: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    }),
  ),
  iou_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
        SimilarityThresholdPolicyRequestSchema,
      ]),
    ).annotate({
      description:
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    }),
  ),
  oks_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    }),
  ),
  boundary_f_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  boundary_f_tolerance: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  point_size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    }),
  ),
  point_size_base: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    }),
  ),
  line_thickness: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    }),
  ),
  match_orientation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Enables or disables polyline orientation comparison',
    }),
  ),
  line_orientation_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    }),
  ),
  match_groups: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    }),
  ),
  group_match_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    }),
  ),
  check_covered_annotations: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
    }),
  ),
  object_visibility_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    }),
  ),
  panoptic_comparison: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Use only the visible part of the masks and polygons in comparisons\n',
    }),
  ),
  attribute_comparison: Schema.optionalKey(
    Schema.NullOr(AttributeComparisonRequestSchema).annotate({
      description:
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    }),
  ),
})

export type QualityRequirementListItemRequest = Schema.Schema.Type<
  typeof QualityRequirementListItemRequestSchema
>

export const PatchedQualitySettingsRequestSchema = Schema.Struct({
  job_filter: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    }),
  ),
  inherit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
    }),
  ),
  max_validations_per_job: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
    }),
  ),
  requirements: Schema.optionalKey(Schema.Array(QualityRequirementListItemRequestSchema)),
})

export type PatchedQualitySettingsRequest = Schema.Schema.Type<
  typeof PatchedQualitySettingsRequestSchema
>

export const PatchedTaskValidationLayoutWriteRequestSchema = Schema.Struct({
  disabled_frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'The list of frame ids to be excluded from validation\n',
    }),
  ),
  frame_selection_method: Schema.optionalKey(
    FrameSelectionMethodSchema.annotate({
      description:
        'The method to use for frame selection of new real frames for honeypots in the task\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
    }),
  ),
  honeypot_real_frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
    }),
  ),
})

export type PatchedTaskValidationLayoutWriteRequest = Schema.Schema.Type<
  typeof PatchedTaskValidationLayoutWriteRequestSchema
>

export const PatchedTaskWriteRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  owner_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
  ),
  assignee_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
  ),
  bug_tracker: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ),
  labels: Schema.optionalKey(Schema.Array(PatchedLabelRequestSchema)),
  subset: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  target_storage: Schema.optionalKey(StorageRequestSchema),
  source_storage: Schema.optionalKey(StorageRequestSchema),
  organization_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
  ),
})

export type PatchedTaskWriteRequest = Schema.Schema.Type<typeof PatchedTaskWriteRequestSchema>

export const PatchedUserGrowthDataRequestSchema = Schema.Struct({
  github_prompt_shown: Schema.optionalKey(Schema.Boolean),
  github_prompt_support_clicked: Schema.optionalKey(Schema.Boolean),
  promotion_notifications_allowed: Schema.optionalKey(Schema.Boolean),
})

export type PatchedUserGrowthDataRequest = Schema.Schema.Type<
  typeof PatchedUserGrowthDataRequestSchema
>

export const PatchedUserRequestSchema = Schema.Struct({
  username: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\w.@+-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  groups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  is_staff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Designates whether the user can log into this admin site.',
    }),
  ),
  is_superuser: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Designates that this user has all permissions without explicitly assigning them.',
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    }),
  ),
  cvat_usage_reason: Schema.optionalKey(
    Schema.Union([CvatUsageReasonEnumSchema, BlankEnumSchema]).annotate({
      description:
        'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
    }),
  ),
  primary_role: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'A predefined role code or custom role text.' }),
  ),
  planned_activities: Schema.optionalKey(
    Schema.Array(PlannedActivitiesEnumSchema)
      .check(Schema.isMaxLength(6))
      .annotate({ description: 'Predefined activity codes selected by the user.' }),
  ),
  data_types: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    )
      .check(Schema.isMaxLength(6))
      .annotate({ description: 'Predefined data type codes and optionally one custom value.' }),
  ),
  discovery_source: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'A predefined discovery source code or custom text.' }),
  ),
})

export type PatchedUserRequest = Schema.Schema.Type<typeof PatchedUserRequestSchema>

export const PatchedWebhookWriteRequestSchema = Schema.Struct({
  target_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 8192, {
        expected: 'a string of at most 8192 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  content_type: Schema.optionalKey(WebhookContentTypeSchema),
  secret: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  is_active: Schema.optionalKey(Schema.Boolean),
  enable_ssl: Schema.optionalKey(Schema.Boolean),
  events: Schema.optionalKey(Schema.Array(EventsEnumSchema).annotate({ writeOnly: true })),
})

export type PatchedWebhookWriteRequest = Schema.Schema.Type<typeof PatchedWebhookWriteRequestSchema>

export const PluginsSchema = Schema.Struct({ ANALYTICS: Schema.Boolean, MODELS: Schema.Boolean })

export type Plugins = Schema.Schema.Type<typeof PluginsSchema>

export const ProjectFileRequestSchema = Schema.Struct({ project_file: Schema.instanceOf(File) })

export type ProjectFileRequest = Schema.Schema.Type<typeof ProjectFileRequestSchema>

export const ProjectWriteRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  labels: Schema.Array(PatchedLabelRequestSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ writeOnly: true }),
  owner_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
  ),
  assignee_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
  ),
  bug_tracker: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ),
  target_storage: Schema.optionalKey(StorageRequestSchema.annotate({ writeOnly: true })),
  source_storage: Schema.optionalKey(StorageRequestSchema.annotate({ writeOnly: true })),
})

export type ProjectWriteRequest = Schema.Schema.Type<typeof ProjectWriteRequestSchema>

export const QualityReportConfusionMatrixAxesSchema = Schema.Struct({
  cols: Schema.String,
  rows: Schema.String,
})

export type QualityReportConfusionMatrixAxes = Schema.Schema.Type<
  typeof QualityReportConfusionMatrixAxesSchema
>

export const QualityReportTargetMetricSummaryMetricEnumSchema = Schema.Literals([
  'accuracy',
  'precision',
  'recall',
  'jaccard_index',
  'dice',
]).annotate({
  description:
    '* `accuracy` - accuracy\n* `precision` - precision\n* `recall` - recall\n* `jaccard_index` - jaccard_index\n* `dice` - dice',
})

export type QualityReportTargetMetricSummaryMetricEnum = Schema.Schema.Type<
  typeof QualityReportTargetMetricSummaryMetricEnumSchema
>

export const QualityReportTargetMetricValuesSchema = Schema.Struct({
  micro: Schema.NullOr(Schema.Number),
  mean: Schema.NullOr(Schema.Number),
  label: Schema.NullOr(Schema.Number),
})

export type QualityReportTargetMetricValues = Schema.Schema.Type<
  typeof QualityReportTargetMetricValuesSchema
>

export const QualityReportTargetMetricSummarySchema = Schema.Struct({
  metric: QualityReportTargetMetricSummaryMetricEnumSchema,
  aggregation: AggregationEnumSchema,
  values: QualityReportTargetMetricValuesSchema,
  worst_labels: Schema.Array(Schema.String),
})

export type QualityReportTargetMetricSummary = Schema.Schema.Type<
  typeof QualityReportTargetMetricSummarySchema
>

export const QualityReportConfusionMatrixSchema = Schema.Struct({
  labels: Schema.Array(Schema.String),
  rows: Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))),
  axes: QualityReportConfusionMatrixAxesSchema,
  precision: Schema.NullOr(Schema.Array(Schema.Number)),
  recall: Schema.NullOr(Schema.Array(Schema.Number)),
  accuracy: Schema.NullOr(Schema.Array(Schema.Number)),
  jaccard_index: Schema.NullOr(Schema.Array(Schema.Number)),
  dice: Schema.NullOr(Schema.Array(Schema.Number)),
  target_metric_summary: QualityReportTargetMetricSummarySchema,
})

export type QualityReportConfusionMatrix = Schema.Schema.Type<
  typeof QualityReportConfusionMatrixSchema
>

export const QualityReportCreateRequestSchema = Schema.Struct({
  task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ writeOnly: true })),
  project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ writeOnly: true })),
})

export type QualityReportCreateRequest = Schema.Schema.Type<typeof QualityReportCreateRequestSchema>

export const QualityRequirementSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  settings_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  task_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  project_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  is_base: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  sort_order: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  filter: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  annotation_type: Schema.optionalKey(
    Schema.NullOr(Schema.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  metric: Schema.optionalKey(
    Schema.NullOr(Schema.Union([QualityTargetMetricSchema, NullEnumSchema])).annotate({
      description:
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    }),
  ),
  required_score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'Defines the minimal quality requirements in terms of the selected target metric.',
    }),
  ),
  parent_requirement: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The parent requirement. Child requirements inherit comparison settings from it.',
    }),
  ),
  effective: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  similarity_metric: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    }),
  ),
  iou_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
        SimilarityThresholdPolicySchema,
      ]),
    ).annotate({
      description:
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    }),
  ),
  oks_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    }),
  ),
  boundary_f_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  boundary_f_tolerance: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  point_size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    }),
  ),
  point_size_base: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    }),
  ),
  line_thickness: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    }),
  ),
  match_orientation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Enables or disables polyline orientation comparison',
    }),
  ),
  line_orientation_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    }),
  ),
  match_groups: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    }),
  ),
  group_match_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    }),
  ),
  check_covered_annotations: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
    }),
  ),
  object_visibility_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    }),
  ),
  panoptic_comparison: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Use only the visible part of the masks and polygons in comparisons\n',
    }),
  ),
  attribute_comparison: Schema.optionalKey(
    Schema.NullOr(AttributeComparisonSchema).annotate({
      description:
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    }),
  ),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type QualityRequirement = Schema.Schema.Type<typeof QualityRequirementSchema>

type QualityRequirementBulkCreateNodeRequestType = {
  name: string
  sort_order?: number
  filter?: string
  enabled?: boolean
  annotation_type?:
    | Schema.Schema.Type<typeof AnnotationTypeEnumSchema>
    | Schema.Schema.Type<typeof BlankEnumSchema>
    | Schema.Schema.Type<typeof NullEnumSchema>
  metric?:
    | Schema.Schema.Type<typeof QualityTargetMetricSchema>
    | Schema.Schema.Type<typeof NullEnumSchema>
  required_score?: number | null
  parent_requirement?: number | null
  similarity_metric?:
    | Schema.Schema.Type<typeof SimilarityMetricEnumSchema>
    | Schema.Schema.Type<typeof BlankEnumSchema>
    | Schema.Schema.Type<typeof NullEnumSchema>
  iou_threshold?: number | Schema.Schema.Type<typeof SimilarityThresholdPolicyRequestSchema>
  oks_threshold?: number | null
  boundary_f_threshold?: number | null
  boundary_f_tolerance?: number | null
  point_size?: number | null
  point_size_base?:
    | Schema.Schema.Type<typeof QualityPointSizeBaseSchema>
    | Schema.Schema.Type<typeof BlankEnumSchema>
    | Schema.Schema.Type<typeof NullEnumSchema>
  line_thickness?: number | null
  match_orientation?: boolean | null
  line_orientation_threshold?: number | null
  match_groups?: boolean | null
  group_match_threshold?: number | null
  check_covered_annotations?: boolean | null
  object_visibility_threshold?: number | null
  panoptic_comparison?: boolean | null
  attribute_comparison?: Schema.Schema.Type<typeof AttributeComparisonRequestSchema>
  children?: readonly QualityRequirementBulkCreateNodeRequestType[]
}

export const QualityRequirementBulkCreateNodeRequestSchema: Schema.Codec<
  QualityRequirementBulkCreateNodeRequestType,
  unknown
> = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  sort_order: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  filter: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  annotation_type: Schema.optionalKey(
    Schema.NullOr(Schema.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  metric: Schema.optionalKey(
    Schema.NullOr(Schema.Union([QualityTargetMetricSchema, NullEnumSchema])).annotate({
      description:
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    }),
  ),
  required_score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'Defines the minimal quality requirements in terms of the selected target metric.',
    }),
  ),
  parent_requirement: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Required for root requirements and forbidden for nested requirements. Must identify an existing requirement from the selected quality settings.',
    }),
  ),
  similarity_metric: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    }),
  ),
  iou_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
        SimilarityThresholdPolicyRequestSchema,
      ]),
    ).annotate({
      description:
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    }),
  ),
  oks_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    }),
  ),
  boundary_f_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  boundary_f_tolerance: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  point_size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    }),
  ),
  point_size_base: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    }),
  ),
  line_thickness: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    }),
  ),
  match_orientation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Enables or disables polyline orientation comparison',
    }),
  ),
  line_orientation_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    }),
  ),
  match_groups: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    }),
  ),
  group_match_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    }),
  ),
  check_covered_annotations: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
    }),
  ),
  object_visibility_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    }),
  ),
  panoptic_comparison: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Use only the visible part of the masks and polygons in comparisons\n',
    }),
  ),
  attribute_comparison: Schema.optionalKey(
    Schema.NullOr(AttributeComparisonRequestSchema).annotate({
      description:
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    }),
  ),
  children: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => QualityRequirementBulkCreateNodeRequestSchema)).annotate({
      description:
        'Nested requirements to create. Their parent is determined by their position in the hierarchy.',
    }),
  ),
})

export type QualityRequirementBulkCreateNodeRequest = Schema.Schema.Type<
  typeof QualityRequirementBulkCreateNodeRequestSchema
>

export const QualityRequirementBulkCreateRequestSchema = Schema.Struct({
  settings_id: Schema.Number.check(Schema.isInt()),
  requirements: Schema.Array(QualityRequirementBulkCreateNodeRequestSchema),
})

export type QualityRequirementBulkCreateRequest = Schema.Schema.Type<
  typeof QualityRequirementBulkCreateRequestSchema
>

export const QualityRequirementRequestSchema = Schema.Struct({
  settings_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  sort_order: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  filter: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  annotation_type: Schema.optionalKey(
    Schema.NullOr(Schema.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  metric: Schema.optionalKey(
    Schema.NullOr(Schema.Union([QualityTargetMetricSchema, NullEnumSchema])).annotate({
      description:
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    }),
  ),
  required_score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'Defines the minimal quality requirements in terms of the selected target metric.',
    }),
  ),
  parent_requirement: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The parent requirement. Child requirements inherit comparison settings from it.',
    }),
  ),
  similarity_metric: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    }),
  ),
  iou_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
        SimilarityThresholdPolicyRequestSchema,
      ]),
    ).annotate({
      description:
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    }),
  ),
  oks_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    }),
  ),
  boundary_f_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  boundary_f_tolerance: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    }),
  ),
  point_size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    }),
  ),
  point_size_base: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema]),
    ).annotate({
      description:
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    }),
  ),
  line_thickness: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    }),
  ),
  match_orientation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Enables or disables polyline orientation comparison',
    }),
  ),
  line_orientation_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    }),
  ),
  match_groups: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    }),
  ),
  group_match_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    }),
  ),
  check_covered_annotations: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
    }),
  ),
  object_visibility_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    }),
  ),
  panoptic_comparison: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Use only the visible part of the masks and polygons in comparisons\n',
    }),
  ),
  attribute_comparison: Schema.optionalKey(
    Schema.NullOr(AttributeComparisonRequestSchema).annotate({
      description:
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    }),
  ),
})

export type QualityRequirementRequest = Schema.Schema.Type<typeof QualityRequirementRequestSchema>

export const QualitySettingsRequestSchema = Schema.Struct({
  job_filter: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    }),
  ),
  inherit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
    }),
  ),
  max_validations_per_job: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
    }),
  ),
  requirements: Schema.optionalKey(Schema.Array(QualityRequirementListItemRequestSchema)),
})

export type QualitySettingsRequest = Schema.Schema.Type<typeof QualitySettingsRequestSchema>

export const RegisterSerializerExSchema = Schema.Struct({
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 5, {
      expected: 'a string of at least 5 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  email_verification_required: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  key: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
})

export type RegisterSerializerEx = Schema.Schema.Type<typeof RegisterSerializerExSchema>

export const RegisterSerializerExRequestSchema = Schema.Struct({
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 5, {
      expected: 'a string of at least 5 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  password1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ writeOnly: true }),
  password2: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ writeOnly: true }),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
})

export type RegisterSerializerExRequest = Schema.Schema.Type<
  typeof RegisterSerializerExRequestSchema
>

export const RestAuthDetailSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type RestAuthDetail = Schema.Schema.Type<typeof RestAuthDetailSchema>

export const RqStatusStateEnumSchema = Schema.Literals([
  'Queued',
  'Started',
  'Finished',
  'Failed',
]).annotate({
  description:
    '* `Queued` - Queued\n* `Started` - Started\n* `Finished` - Finished\n* `Failed` - Failed',
})

export type RqStatusStateEnum = Schema.Schema.Type<typeof RqStatusStateEnumSchema>

export const RqStatusSchema = Schema.Struct({
  state: RqStatusStateEnumSchema,
  message: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  progress: Schema.Number.check(Schema.isLessThanOrEqualTo(100)).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
})

export type RqStatus = Schema.Schema.Type<typeof RqStatusSchema>

export const TaskFileRequestSchema = Schema.Struct({ task_file: Schema.instanceOf(File) })

export type TaskFileRequest = Schema.Schema.Type<typeof TaskFileRequestSchema>

export const TaskValidationLayoutReadSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.NullOr(Schema.Union([ValidationModeSchema, NullEnumSchema])).annotate({
      readOnly: true,
    }),
  ),
  frames_per_job_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  validation_frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'The list of frame ids to be used for validation\n',
    }),
  ),
  disabled_frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'The list of frame ids excluded from validation\n',
    }),
  ),
  honeypot_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  honeypot_frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'The list of frame ids for all honeypots in the task\n',
    }),
  ),
  honeypot_real_frames: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'The list of real (validation) frame ids for all honeypots in the task\n',
    }),
  ),
})

export type TaskValidationLayoutRead = Schema.Schema.Type<typeof TaskValidationLayoutReadSchema>

export const TaskWriteRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  owner_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
  ),
  assignee_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
  ),
  bug_tracker: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ),
  overlap: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  segment_size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  labels: Schema.optionalKey(Schema.Array(PatchedLabelRequestSchema)),
  subset: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  target_storage: Schema.optionalKey(StorageRequestSchema),
  source_storage: Schema.optionalKey(StorageRequestSchema),
  initial_replicas: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        'The number of replica jobs for each annotation job. Configured at task creation',
    }),
  ),
  consensus_replicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
      jsonSchemaDeprecated: true,
      writeOnly: true,
    }),
  ),
})

export type TaskWriteRequest = Schema.Schema.Type<typeof TaskWriteRequestSchema>

export const TokenSchema = Schema.Struct({
  key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ),
}).annotate({ description: 'Serializer for Token model.' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const WebhookWriteRequestSchema = Schema.Struct({
  target_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 8192, {
      expected: 'a string of at most 8192 characters',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: WebhookTypeSchema,
  content_type: Schema.optionalKey(WebhookContentTypeSchema),
  secret: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  is_active: Schema.optionalKey(Schema.Boolean),
  enable_ssl: Schema.optionalKey(Schema.Boolean),
  project_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
  ),
  events: Schema.Array(EventsEnumSchema).annotate({ writeOnly: true }),
})

export type WebhookWriteRequest = Schema.Schema.Type<typeof WebhookWriteRequestSchema>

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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      guide_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      file: Schema.instanceOf(File).annotate({ writeOnly: true }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetReadSchema),
})

export const getApiAssetsUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
})

export const deleteApiAssetsUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
})

export const getApiAuthAccessTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      read_only: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedAccessTokenReadListSchema),
})

export const postApiAuthAccessTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AccessTokenWriteRequestSchema),
  response: Schema.toStandardSchemaV1(AccessTokenReadSchema),
})

export const getApiAuthAccessTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccessTokenReadSchema),
})

export const deleteApiAuthAccessTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiAuthAccessTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedAccessTokenWriteRequestSchema),
  response: Schema.toStandardSchemaV1(AccessTokenReadSchema),
})

export const getApiAuthAccessTokensSelfHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccessTokenReadSchema),
})

export const postApiAuthLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoginSerializerExRequestSchema),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const postApiAuthLogoutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RestAuthDetailSchema),
})

export const postApiAuthPasswordChangeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PasswordChangeRequestSchema),
  response: Schema.toStandardSchemaV1(RestAuthDetailSchema),
})

export const postApiAuthPasswordResetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PasswordResetSerializerExRequestSchema),
  response: Schema.toStandardSchemaV1(RestAuthDetailSchema),
})

export const postApiAuthPasswordResetConfirmHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PasswordResetConfirmRequestSchema),
  response: Schema.toStandardSchemaV1(RestAuthDetailSchema),
})

export const postApiAuthRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegisterSerializerExRequestSchema),
  response: Schema.toStandardSchemaV1(RegisterSerializerExSchema),
})

export const getApiAuthRulesHandler = defineHandler({})

export const getApiCloudstoragesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      credentials_type: Schema.optionalKey(
        Schema.Literals([
          'KEY_SECRET_KEY_PAIR',
          'ACCOUNT_NAME_TOKEN_PAIR',
          'KEY_FILE_PATH',
          'ANONYMOUS_ACCESS',
          'CONNECTION_STRING',
        ]),
      ),
      filter: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      owner: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      provider_type: Schema.optionalKey(
        Schema.Literals(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE']),
      ),
      resource: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedCloudStorageReadListSchema),
})

export const postApiCloudstoragesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_type: ProviderTypeEnumSchema,
      resource: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 222, {
          expected: 'a string of at most 222 characters',
        }),
      ),
      display_name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 63, {
          expected: 'a string of at most 63 characters',
        }),
      ),
      owner: Schema.optionalKey(BasicUserRequestSchema),
      credentials_type: CredentialsTypeEnumSchema,
      session_token: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 440, {
            expected: 'a string of at most 440 characters',
          }),
        ),
      ),
      account_name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 24, {
            expected: 'a string of at most 24 characters',
          }),
        ),
      ),
      key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ),
      ),
      secret_key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      ),
      connection_string: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ),
      key_file: Schema.optionalKey(Schema.instanceOf(File)),
      specific_attributes: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ),
      description: Schema.optionalKey(Schema.String),
      manifests: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  json: Schema.toStandardSchemaV1(CloudStorageWriteRequestSchema),
  response: Schema.toStandardSchemaV1(CloudStorageReadSchema),
})

export const getApiCloudstoragesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CloudStorageReadSchema),
})

export const deleteApiCloudstoragesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiCloudstoragesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_type: Schema.optionalKey(ProviderTypeEnumSchema),
      resource: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 222, {
            expected: 'a string of at most 222 characters',
          }),
        ),
      ),
      display_name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 63, {
            expected: 'a string of at most 63 characters',
          }),
        ),
      ),
      owner: Schema.optionalKey(BasicUserRequestSchema),
      credentials_type: Schema.optionalKey(CredentialsTypeEnumSchema),
      session_token: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 440, {
            expected: 'a string of at most 440 characters',
          }),
        ),
      ),
      account_name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 24, {
            expected: 'a string of at most 24 characters',
          }),
        ),
      ),
      key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ),
      ),
      secret_key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      ),
      connection_string: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ),
      key_file: Schema.optionalKey(Schema.instanceOf(File)),
      specific_attributes: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ),
      description: Schema.optionalKey(Schema.String),
      manifests: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedCloudStorageWriteRequestSchema),
  response: Schema.toStandardSchemaV1(CloudStorageReadSchema),
})

export const getApiCloudstoragesIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiCloudstoragesIdContentV2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      manifest_path: Schema.optionalKey(Schema.String),
      next_token: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      prefix: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CloudStorageContentSchema),
})

export const getApiCloudstoragesIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getApiCloudstoragesIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Literals(['AVAILABLE', 'NOT_FOUND', 'FORBIDDEN'])),
})

export const getApiCommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      frame_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      issue_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      job_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      owner: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedCommentReadListSchema),
})

export const postApiCommentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CommentWriteRequestSchema),
  response: Schema.toStandardSchemaV1(CommentReadSchema),
})

export const getApiCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentReadSchema),
})

export const deleteApiCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedCommentWriteRequestSchema),
  response: Schema.toStandardSchemaV1(CommentReadSchema),
})

export const postApiConsensusMergesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConsensusMergeCreateRequestSchema),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const getApiConsensusSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      task_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedConsensusSettingsListSchema),
})

export const getApiConsensusSettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsensusSettingsSchema),
})

export const patchApiConsensusSettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedConsensusSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(ConsensusSettingsSchema),
})

export const getApiEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(Schema.Literal('download')),
      filename: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      job_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      query_id: Schema.optionalKey(Schema.String),
      task_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      user_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const postApiEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ClientEventsRequestSchema),
  response: Schema.toStandardSchemaV1(ClientEventsSchema),
})

export const postApiEventsExportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      job_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      task_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      user_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const getApiGrowthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedUserGrowthDataListSchema),
})

export const getApiGrowthIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserGrowthDataSchema),
})

export const patchApiGrowthIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchedUserGrowthDataRequestSchema),
  response: Schema.toStandardSchemaV1(UserGrowthDataSchema),
})

export const postApiGuidesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AnnotationGuideWriteRequestSchema),
  response: Schema.toStandardSchemaV1(AnnotationGuideReadSchema),
})

export const getApiGuidesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnnotationGuideReadSchema),
})

export const deleteApiGuidesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiGuidesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedAnnotationGuideWriteRequestSchema),
  response: Schema.toStandardSchemaV1(AnnotationGuideReadSchema),
})

export const getApiInvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accepted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      owner: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedInvitationReadListSchema),
})

export const postApiInvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(InvitationWriteRequestSchema),
  response: Schema.toStandardSchemaV1(InvitationReadSchema),
})

export const getApiInvitationsKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(InvitationReadSchema),
})

export const deleteApiInvitationsKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
})

export const postApiInvitationsKeyAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(AcceptInvitationReadSchema),
})

export const postApiInvitationsKeyDeclineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
})

export const postApiInvitationsKeyResendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
})

export const getApiIssuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      assignee: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      frame_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      job_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      owner: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      resolved: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      task_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedIssueReadListSchema),
})

export const postApiIssuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(IssueWriteRequestSchema),
  response: Schema.toStandardSchemaV1(IssueReadSchema),
})

export const getApiIssuesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(IssueReadSchema),
})

export const deleteApiIssuesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiIssuesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedIssueWriteRequestSchema),
  response: Schema.toStandardSchemaV1(IssueReadSchema),
})

export const getApiJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      assignee: Schema.optionalKey(Schema.String),
      dimension: Schema.optionalKey(Schema.Literals(['1d', '2d', '3d'])),
      filter: Schema.optionalKey(Schema.String),
      media_type: Schema.optionalKey(Schema.Literals(['image', 'point_cloud', 'audio'])),
      mode: Schema.optionalKey(Schema.Literals(['annotation', 'interpolation'])),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      parent_job_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_name: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      stage: Schema.optionalKey(Schema.Literals(['annotation', 'validation', 'acceptance'])),
      state: Schema.optionalKey(Schema.Literals(['new', 'in progress', 'completed', 'rejected'])),
      task_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      task_name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['annotation', 'ground_truth', 'replica'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedJobReadListSchema),
})

export const postApiJobsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(JobWriteRequestSchema),
  response: Schema.toStandardSchemaV1(JobReadSchema),
})

export const getApiJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobReadSchema),
})

export const deleteApiJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedJobWriteRequestSchema),
  response: Schema.toStandardSchemaV1(JobReadSchema),
})

export const getApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(Schema.String),
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.String),
      location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabeledDataSchema),
})

export const putApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tags: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      shapes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              type: ShapeTypeSchema,
              occluded: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
              outside: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
              z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              rotation: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              points: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              score: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
              elements: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      type: ShapeTypeSchema,
                      occluded: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      outside: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      rotation: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      points: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      group: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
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
                              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      source: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      score: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                    }),
                  ),
                ),
              ),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      tracks: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              shapes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      type: ShapeTypeSchema,
                      occluded: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      outside: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      rotation: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      points: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    }),
                  ),
                ),
              ),
              elements: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      group: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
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
                              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      source: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      shapes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              type: ShapeTypeSchema,
                              occluded: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                              outside: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                              z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt())
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                              rotation: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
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
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(360),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                              points: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Finite,
                                          SchemaTransformation.transform({
                                            decode: (input) => Number(input),
                                            encode: (output) => String(output),
                                          }),
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              attributes: Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.Struct({
                                      spec_id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
                                        .pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        )
                                        .check(Schema.isInt()),
                                      value: Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length <= 4096, {
                                          expected: 'a string of at most 4096 characters',
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                              id: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) => (input === 'null' ? null : input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.NullOr(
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
                                        .check(Schema.isInt()),
                                    ),
                                  ),
                                ),
                              ),
                              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                            }),
                          ),
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      intervals: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              score: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
              start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                .annotate({ description: 'Must be within the task frame bounds.' }),
              stop: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).annotate({
                description: 'Exclusive interval end. May be one greater than the task stop frame.',
              }),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  json: Schema.toStandardSchemaV1(LabeledDataRequestSchema),
})

export const postApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.String),
      import_mode: Schema.Literals(['append', 'replace']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('replace')),
      ),
      location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
      use_default_location: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  form: Schema.toStandardSchemaV1(AnnotationFileRequestSchema),
  json: Schema.toStandardSchemaV1(AnnotationFileRequestSchema),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const deleteApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ action: Schema.Literals(['create', 'delete', 'update']) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tags: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      shapes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              type: ShapeTypeSchema,
              occluded: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
              outside: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
              z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              rotation: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              points: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              score: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
              elements: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      type: ShapeTypeSchema,
                      occluded: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      outside: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      rotation: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      points: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      group: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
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
                              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      source: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      score: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                    }),
                  ),
                ),
              ),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      tracks: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              shapes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      type: ShapeTypeSchema,
                      occluded: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      outside: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      rotation: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      points: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    }),
                  ),
                ),
              ),
              elements: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      group: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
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
                              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      source: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      shapes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              type: ShapeTypeSchema,
                              occluded: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                              outside: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                              z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt())
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                              rotation: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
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
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(360),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                              points: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Finite,
                                          SchemaTransformation.transform({
                                            decode: (input) => Number(input),
                                            encode: (output) => String(output),
                                          }),
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              attributes: Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.Struct({
                                      spec_id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
                                        .pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        )
                                        .check(Schema.isInt()),
                                      value: Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length <= 4096, {
                                          expected: 'a string of at most 4096 characters',
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                              id: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) => (input === 'null' ? null : input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.NullOr(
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
                                        .check(Schema.isInt()),
                                    ),
                                  ),
                                ),
                              ),
                              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                            }),
                          ),
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      intervals: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              score: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
              start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                .annotate({ description: 'Must be within the task frame bounds.' }),
              stop: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).annotate({
                description: 'Exclusive interval end. May be one greater than the task stop frame.',
              }),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedLabeledDataRequestSchema),
})

export const getApiJobsIdDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      number: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      quality: Schema.optionalKey(Schema.Literals(['compressed', 'original'])),
      type: Schema.Literals(['chunk', 'context_image', 'frame']),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getApiJobsIdDataMetaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(DataMetaReadSchema),
})

export const patchApiJobsIdDataMetaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedJobDataMetaWriteRequestSchema),
  response: Schema.toStandardSchemaV1(DataMetaReadSchema),
})

export const postApiJobsIdDatasetExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      format: Schema.String,
      location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
      save_images: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const getApiJobsIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ prefer: Schema.optionalKey(Schema.String) })),
})

export const getApiJobsIdValidationLayoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobValidationLayoutReadSchema),
})

export const patchApiJobsIdValidationLayoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedJobValidationLayoutWriteRequestSchema),
  response: Schema.toStandardSchemaV1(JobValidationLayoutReadSchema),
})

export const getApiLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      color: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      job_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      name: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      parent: Schema.optionalKey(Schema.String),
      parent_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      task_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedLabelListSchema),
})

export const getApiLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const deleteApiLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedLabelRequestSchema),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const getApiLambdaFunctionsHandler = defineHandler({})

export const getApiLambdaFunctionsFuncIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      func_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiLambdaFunctionsFuncIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      func_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(OnlineFunctionCallRequestSchema),
})

export const getApiLambdaRequestsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FunctionCallSchema)),
})

export const postApiLambdaRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(FunctionCallRequestSchema),
  response: Schema.toStandardSchemaV1(FunctionCallSchema),
})

export const getApiLambdaRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(FunctionCallSchema),
})

export const deleteApiLambdaRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiMembershipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      role: Schema.optionalKey(Schema.Literals(['worker', 'supervisor', 'maintainer', 'owner'])),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedMembershipReadListSchema),
})

export const getApiMembershipsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipReadSchema),
})

export const deleteApiMembershipsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiMembershipsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedMembershipWriteRequestSchema),
  response: Schema.toStandardSchemaV1(MembershipReadSchema),
})

export const getApiOrganizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      owner: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      search: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedOrganizationReadListSchema),
})

export const postApiOrganizationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrganizationWriteRequestSchema),
  response: Schema.toStandardSchemaV1(OrganizationReadSchema),
})

export const getApiOrganizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationReadSchema),
})

export const deleteApiOrganizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiOrganizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedOrganizationWriteRequestSchema),
  response: Schema.toStandardSchemaV1(OrganizationReadSchema),
})

export const getApiProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      assignee: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      owner: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['annotation', 'validation', 'completed'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedProjectReadListSchema),
})

export const postApiProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ProjectWriteRequestSchema),
  response: Schema.toStandardSchemaV1(ProjectReadSchema),
})

export const getApiProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectReadSchema),
})

export const deleteApiProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedProjectWriteRequestSchema),
  response: Schema.toStandardSchemaV1(ProjectReadSchema),
})

export const postApiProjectsIdBackupExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      lightweight: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const postApiProjectsIdDatasetIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.String),
      location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
    }),
  ),
  form: Schema.toStandardSchemaV1(DatasetFileRequestSchema),
  json: Schema.toStandardSchemaV1(DatasetFileRequestSchema),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const postApiProjectsIdDatasetExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      format: Schema.String,
      location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
      save_images: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const getApiProjectsIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ prefer: Schema.optionalKey(Schema.String) })),
})

export const postApiProjectsBackupIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      location: Schema.Literals(['cloud_storage', 'local']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('local')),
      ),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(ProjectFileRequestSchema),
  json: Schema.toStandardSchemaV1(ProjectFileRequestSchema),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const getApiQualityConflictsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      frame: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      job_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      report_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      severity: Schema.optionalKey(Schema.Literal('error')),
      sort: Schema.optionalKey(Schema.String),
      task_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
          'missing_annotation',
          'extra_annotation',
          'mismatching_label',
          'mismatching_direction',
          'mismatching_attributes',
          'mismatching_groups',
          'covered_annotation',
        ]),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedAnnotationConflictListSchema),
})

export const getApiQualityReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      include_legacy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      job_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      parent_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      target: Schema.optionalKey(Schema.Literals(['job', 'project', 'task'])),
      task_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedQualityReportListSchema),
})

export const postApiQualityReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ rq_id: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(QualityReportCreateRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Union([QualityReportSchema, RqIdSchema])),
})

export const getApiQualityReportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(QualityReportSchema),
})

export const getApiQualityReportsIdConfusionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getApiQualityReportsIdConfusionMatrixHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['csv', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      requirement: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(QualityReportConfusionMatrixSchema),
})

export const getApiQualityReportsIdDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getApiQualitySettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      inherit: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      parent_type: Schema.optionalKey(Schema.Literals(['project', 'task'])),
      project_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      task_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedQualitySettingsListSchema),
})

export const getApiQualitySettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(QualitySettingsSchema),
})

export const putApiQualitySettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(QualitySettingsRequestSchema),
  response: Schema.toStandardSchemaV1(QualitySettingsSchema),
})

export const patchApiQualitySettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedQualitySettingsRequestSchema),
  response: Schema.toStandardSchemaV1(QualitySettingsSchema),
})

export const getApiQualitySettingsRequirementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      annotation_type: Schema.optionalKey(
        Schema.Literals([
          'tag',
          'rectangle',
          'skeleton',
          'skeleton_keypoint',
          'points',
          'polyline',
          'mask',
          'polygon',
          'ellipse',
        ]),
      ),
      enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      settings_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      task_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedQualityRequirementListItemListSchema),
})

export const postApiQualitySettingsRequirementsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QualityRequirementRequestSchema),
  response: Schema.toStandardSchemaV1(QualityRequirementSchema),
})

export const getApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(QualityRequirementSchema),
})

export const putApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(QualityRequirementRequestSchema),
  response: Schema.toStandardSchemaV1(QualityRequirementSchema),
})

export const deleteApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedQualityRequirementRequestSchema),
  response: Schema.toStandardSchemaV1(QualityRequirementSchema),
})

export const postApiQualitySettingsRequirementsBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QualityRequirementBulkCreateRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(QualityRequirementSchema)),
})

export const getApiRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.String),
      job_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['queued', 'started', 'failed', 'finished'])),
      subresource: Schema.optionalKey(Schema.String),
      target: Schema.optionalKey(Schema.String),
      task_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedRequestListSchema),
})

export const getApiRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RequestSchema),
})

export const postApiRequestsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiSchemaIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      scheme: Schema.optionalKey(Schema.Literals(['json', 'yaml'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiServerAboutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AboutSchema),
})

export const getApiServerAnnotationFormatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DatasetFormatsSchema),
})

export const getApiServerPluginsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PluginsSchema),
})

export const getApiServerShareHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      directory: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FileInfoSchema)),
})

export const getApiTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      assignee: Schema.optionalKey(Schema.String),
      dimension: Schema.optionalKey(Schema.Literals(['1d', '2d', '3d'])),
      filter: Schema.optionalKey(Schema.String),
      media_type: Schema.optionalKey(Schema.Literals(['image', 'point_cloud', 'audio'])),
      mode: Schema.optionalKey(Schema.Literals(['annotation', 'interpolation'])),
      name: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      owner: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_name: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['annotation', 'validation', 'completed'])),
      subset: Schema.optionalKey(Schema.String),
      tracker_link: Schema.optionalKey(Schema.String),
      validation_mode: Schema.optionalKey(Schema.Literals(['gt', 'gt_pool'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedTaskReadListSchema),
})

export const postApiTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TaskWriteRequestSchema),
  response: Schema.toStandardSchemaV1(TaskReadSchema),
})

export const getApiTasksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskReadSchema),
})

export const deleteApiTasksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiTasksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedTaskWriteRequestSchema),
  response: Schema.toStandardSchemaV1(TaskReadSchema),
})

export const getApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabeledDataSchema),
})

export const putApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tags: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      shapes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              type: ShapeTypeSchema,
              occluded: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
              outside: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
              z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              rotation: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              points: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              score: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
              elements: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      type: ShapeTypeSchema,
                      occluded: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      outside: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      rotation: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      points: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      group: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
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
                              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      source: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      score: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                    }),
                  ),
                ),
              ),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      tracks: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              shapes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      type: ShapeTypeSchema,
                      occluded: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      outside: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      rotation: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      points: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    }),
                  ),
                ),
              ),
              elements: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      group: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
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
                              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      source: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      shapes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              type: ShapeTypeSchema,
                              occluded: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                              outside: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                              z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt())
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                              rotation: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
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
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(360),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                              points: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Finite,
                                          SchemaTransformation.transform({
                                            decode: (input) => Number(input),
                                            encode: (output) => String(output),
                                          }),
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              attributes: Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.Struct({
                                      spec_id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
                                        .pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        )
                                        .check(Schema.isInt()),
                                      value: Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length <= 4096, {
                                          expected: 'a string of at most 4096 characters',
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                              id: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) => (input === 'null' ? null : input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.NullOr(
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
                                        .check(Schema.isInt()),
                                    ),
                                  ),
                                ),
                              ),
                              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                            }),
                          ),
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      intervals: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              score: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
              start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                .annotate({ description: 'Must be within the task frame bounds.' }),
              stop: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).annotate({
                description: 'Exclusive interval end. May be one greater than the task stop frame.',
              }),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  json: Schema.toStandardSchemaV1(LabeledDataRequestSchema),
})

export const postApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.String),
      import_mode: Schema.Literals(['append', 'replace']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('replace')),
      ),
      location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
      use_default_location: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  form: Schema.toStandardSchemaV1(AnnotationFileRequestSchema),
  json: Schema.toStandardSchemaV1(AnnotationFileRequestSchema),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const deleteApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ action: Schema.Literals(['create', 'delete', 'update']) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tags: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      shapes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              type: ShapeTypeSchema,
              occluded: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
              outside: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
              z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              rotation: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              points: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              score: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
              elements: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      type: ShapeTypeSchema,
                      occluded: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      outside: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      rotation: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      points: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      group: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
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
                              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      source: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      score: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
                    }),
                  ),
                ),
              ),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      tracks: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              shapes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      type: ShapeTypeSchema,
                      occluded: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      outside: Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                      z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      rotation: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360))
                        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      points: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    }),
                  ),
                ),
              ),
              elements: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) => (input === 'null' ? null : input),
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.NullOr(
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
                                .check(Schema.isInt()),
                            ),
                          ),
                        ),
                      ),
                      label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      group: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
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
                              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                      source: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
                      frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      attributes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt()),
                              value: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 4096, {
                                  expected: 'a string of at most 4096 characters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                      shapes: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              type: ShapeTypeSchema,
                              occluded: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                              outside: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
                              z_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt())
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                              rotation: Schema.String.check(
                                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              )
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
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(360),
                                )
                                .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
                              points: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Finite,
                                          SchemaTransformation.transform({
                                            decode: (input) => Number(input),
                                            encode: (output) => String(output),
                                          }),
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              attributes: Schema.Unknown.pipe(
                                Schema.decodeTo(
                                  Schema.Unknown,
                                  SchemaTransformation.transform<unknown, unknown>({
                                    decode: (input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    encode: (output) => output,
                                  }),
                                ),
                                Schema.decodeTo(
                                  Schema.Array(
                                    Schema.Struct({
                                      spec_id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
                                        .pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        )
                                        .check(Schema.isInt()),
                                      value: Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length <= 4096, {
                                          expected: 'a string of at most 4096 characters',
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
                              id: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) => (input === 'null' ? null : input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.NullOr(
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
                                        .check(Schema.isInt()),
                                    ),
                                  ),
                                ),
                              ),
                              frame: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                            }),
                          ),
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      intervals: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                        .check(Schema.isInt()),
                    ),
                  ),
                ),
              ),
              label_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              group: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('manual'))),
              attributes: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      spec_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt()),
                      value: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    }),
                  ),
                ),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
              score: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
              start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                .annotate({ description: 'Must be within the task frame bounds.' }),
              stop: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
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
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                ),
              ).annotate({
                description: 'Exclusive interval end. May be one greater than the task stop frame.',
              }),
            }),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedLabeledDataRequestSchema),
  response: Schema.toStandardSchemaV1(LabeledDataSchema),
})

export const postApiTasksIdBackupExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      lightweight: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const getApiTasksIdDataIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      quality: Schema.optionalKey(Schema.Literals(['compressed', 'original'])),
      type: Schema.Literals(['chunk', 'context_image', 'frame']),
    }),
  ),
})

export const postApiTasksIdDataIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'upload-finish': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'upload-multiple': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'upload-start': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      chunk_size: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
            ),
          ),
        ).annotate({ description: 'Maximum number of frames per chunk' }),
      ),
      image_quality: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({
            description:
              'Image quality to use during annotation, required for image and video-based tasks',
          }),
      ),
      start_frame: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ description: 'First frame index' }),
      ),
      stop_frame: Schema.optionalKey(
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          )
          .annotate({ description: 'Last frame index' }),
      ),
      frame_filter: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ description: "Frame filter. The only supported syntax is: 'step=N'" }),
      ),
      client_files: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({
          description:
            '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        }),
      server_files: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
        ),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({
          description:
            '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        }),
      remote_files: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
        ),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({
          description:
            '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        }),
      use_zip_chunks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
        }),
      server_files_exclude: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
        ),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({
          description:
            "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
        }),
      cloud_storage_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                .check(Schema.isInt()),
            ),
          ),
        ).annotate({
          description:
            'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
          writeOnly: true,
        }),
      ),
      use_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
        }),
      copy_data: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
        }),
      storage_method: Schema.optionalKey(StorageMethodSchema),
      sorting_method: Schema.optionalKey(SortingMethodSchema),
      filename_pattern: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ).annotate({
          description:
            'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
        }),
      ),
      job_file_mapping: Schema.optionalKey(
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
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 1024, {
                        expected: 'a string of at most 1024 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
          writeOnly: true,
        }),
      ),
      upload_file_order: Schema.optionalKey(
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
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ),
          ),
        ).annotate({
          description:
            'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
          writeOnly: true,
        }),
      ),
      validation_params: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Struct({
                mode: ValidationModeSchema,
                frame_selection_method: Schema.optionalKey(FrameSelectionMethodSchema),
                random_seed: Schema.optionalKey(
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                    .annotate({
                      description:
                        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
                    }),
                ),
                frames: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ),
                    ),
                  ).annotate({
                    description:
                      'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
                    writeOnly: true,
                  }),
                ),
                frame_count: Schema.optionalKey(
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description:
                        'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                    }),
                ),
                frame_share: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                    }),
                ),
                frames_per_job_count: Schema.optionalKey(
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                    .annotate({
                      description:
                        'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                    }),
                ),
                frames_per_job_share: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                    }),
                ),
              }),
            ),
          ),
        ),
      ),
    }).annotate({
      description:
        'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
    }),
  ),
  json: Schema.toStandardSchemaV1(DataRequestSchema),
  response: Schema.toStandardSchemaV1(DataResponseSchema),
})

export const getApiTasksIdDataMetaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(DataMetaReadSchema),
})

export const patchApiTasksIdDataMetaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedDataMetaWriteRequestSchema),
  response: Schema.toStandardSchemaV1(DataMetaReadSchema),
})

export const postApiTasksIdDatasetExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      format: Schema.String,
      location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
      save_images: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const getApiTasksIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ prefer: Schema.optionalKey(Schema.String) })),
})

export const getApiTasksIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(RqStatusSchema),
})

export const getApiTasksIdValidationLayoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskValidationLayoutReadSchema),
})

export const patchApiTasksIdValidationLayoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedTaskValidationLayoutWriteRequestSchema),
  response: Schema.toStandardSchemaV1(TaskValidationLayoutReadSchema),
})

export const postApiTasksBackupIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cloud_storage_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filename: Schema.optionalKey(Schema.String),
      location: Schema.Literals(['cloud_storage', 'local']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('local')),
      ),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(TaskFileRequestSchema),
  json: Schema.toStandardSchemaV1(TaskFileRequestSchema),
  response: Schema.toStandardSchemaV1(RqIdSchema),
})

export const getApiUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      first_name: Schema.optionalKey(Schema.String),
      is_active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      last_name: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedMetaUserListSchema),
})

export const getApiUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MetaUserSchema),
})

export const deleteApiUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedUserRequestSchema),
  response: Schema.toStandardSchemaV1(MetaUserSchema),
})

export const getApiUsersSelfHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MetaUserSchema),
})

export const getApiWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      owner: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      target_url: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['organization', 'project', 'server'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedWebhookReadListSchema),
})

export const postApiWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-organization': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(WebhookWriteRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookReadSchema),
})

export const getApiWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookReadSchema),
})

export const putApiWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebhookWriteRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookReadSchema),
})

export const deleteApiWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchApiWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchedWebhookWriteRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookReadSchema),
})

export const getApiWebhooksIdDeliveriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedWebhookDeliveryReadListSchema),
})

export const getApiWebhooksIdDeliveriesDeliveryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      delivery_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookDeliveryReadSchema),
})

export const postApiWebhooksIdDeliveriesDeliveryIdRedeliveryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      delivery_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postApiWebhooksIdPingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookDeliveryReadSchema),
})

export const getApiWebhooksEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['all', 'organization', 'project', 'server']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventsSchema),
})
