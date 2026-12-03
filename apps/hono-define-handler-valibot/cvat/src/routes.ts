import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AboutSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(128)),
  description: v.pipe(v.string(), v.maxCodePoints(2048)),
  version: v.pipe(v.string(), v.maxCodePoints(64)),
  logo_url: v.string(),
  subtitle: v.pipe(v.string(), v.maxCodePoints(1024)),
})

export type About = v.InferOutput<typeof AboutSchema>

export const AcceptInvitationReadSchema = v.object({ organization_slug: v.string() })

export type AcceptInvitationRead = v.InferOutput<typeof AcceptInvitationReadSchema>

export const BasicUserSchema = v.object({
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  username: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.maxCodePoints(150)),
    v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  ),
  first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
  last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
})

export type BasicUser = v.InferOutput<typeof BasicUserSchema>

export const AccessTokenReadSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.pipe(
      v.string(),
      v.description('A free-form name for the token.'),
      v.metadata({ readOnly: true }),
    ),
    created_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    updated_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    expiry_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Once the token expires, clients cannot use it anymore.'),
      v.metadata({ readOnly: true }),
    ),
    last_used_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The last use date of the token. This field is NOT updated after each\nuser request. The minimum expected resolution should be 1 day.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
    read_only: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    owner: BasicUserSchema,
    value: v.pipe(
      v.string(),
      v.description('The raw value of the token. Must be saved by the user, returned only once'),
    ),
  }),
)

export type AccessTokenRead = v.InferOutput<typeof AccessTokenReadSchema>

export const AccessTokenWriteRequestSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description("A free-form name for the token. Doesn't have to be unique"),
  ),
  expiry_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
      ),
    ),
  ),
  read_only: v.optional(v.boolean()),
})

export type AccessTokenWriteRequest = v.InferOutput<typeof AccessTokenWriteRequestSchema>

export const AggregationEnumSchema = v.pipe(
  v.picklist(['micro', 'mean', 'label']),
  v.description('* `micro` - micro\n* `mean` - mean\n* `label` - label'),
)

export type AggregationEnum = v.InferOutput<typeof AggregationEnumSchema>

export const AllWebhookTypeSchema = v.pipe(
  v.picklist(['organization', 'project', 'server', 'all']),
  v.description(
    '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER\n* `all` - ALL',
  ),
)

export type AllWebhookType = v.InferOutput<typeof AllWebhookTypeSchema>

export const AnnotationConflictTypeSchema = v.pipe(
  v.picklist([
    'missing_annotation',
    'extra_annotation',
    'mismatching_label',
    'mismatching_direction',
    'mismatching_attributes',
    'mismatching_groups',
    'covered_annotation',
  ]),
  v.description(
    '* `missing_annotation` - MISSING_ANNOTATION\n* `extra_annotation` - EXTRA_ANNOTATION\n* `mismatching_label` - MISMATCHING_LABEL\n* `mismatching_direction` - MISMATCHING_DIRECTION\n* `mismatching_attributes` - MISMATCHING_ATTRIBUTES\n* `mismatching_groups` - MISMATCHING_GROUPS\n* `covered_annotation` - COVERED_ANNOTATION',
  ),
)

export type AnnotationConflictType = v.InferOutput<typeof AnnotationConflictTypeSchema>

export const AnnotationConflictAnnotationTypeSchema = v.pipe(
  v.picklist(['tag', 'shape', 'track']),
  v.description('* `tag` - TAG\n* `shape` - SHAPE\n* `track` - TRACK'),
)

export type AnnotationConflictAnnotationType = v.InferOutput<
  typeof AnnotationConflictAnnotationTypeSchema
>

export const ShapeTypeSchema = v.pipe(
  v.picklist([
    'rectangle',
    'polygon',
    'polyline',
    'points',
    'ellipse',
    'cuboid',
    'mask',
    'skeleton',
  ]),
  v.description(
    '* `rectangle` - RECTANGLE\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `points` - POINTS\n* `ellipse` - ELLIPSE\n* `cuboid` - CUBOID\n* `mask` - MASK\n* `skeleton` - SKELETON',
  ),
)

export type ShapeType = v.InferOutput<typeof ShapeTypeSchema>

export const NullEnumSchema = v.null()

export type NullEnum = v.InferOutput<typeof NullEnumSchema>

export const AnnotationIdSchema = v.partial(
  v.object({
    obj_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    job_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    type: v.pipe(AnnotationConflictAnnotationTypeSchema, v.metadata({ readOnly: true })),
    shape_type: v.pipe(
      v.nullable(v.union([ShapeTypeSchema, NullEnumSchema])),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type AnnotationId = v.InferOutput<typeof AnnotationIdSchema>

export const AnnotationConflictSeveritySchema = v.pipe(
  v.literal('error'),
  v.description('* `error` - ERROR'),
)

export type AnnotationConflictSeverity = v.InferOutput<typeof AnnotationConflictSeveritySchema>

export const AnnotationConflictRequirementSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type AnnotationConflictRequirement = v.InferOutput<
  typeof AnnotationConflictRequirementSchema
>

export const AnnotationConflictSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  frame: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  type: v.optional(v.pipe(AnnotationConflictTypeSchema, v.metadata({ readOnly: true }))),
  annotation_ids: v.array(AnnotationIdSchema),
  report_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  severity: v.optional(v.pipe(AnnotationConflictSeveritySchema, v.metadata({ readOnly: true }))),
  attribute_names: v.optional(v.pipe(v.array(v.string()), v.metadata({ readOnly: true }))),
  requirements: v.optional(
    v.pipe(v.array(AnnotationConflictRequirementSchema), v.metadata({ readOnly: true })),
  ),
})

export type AnnotationConflict = v.InferOutput<typeof AnnotationConflictSchema>

export const AnnotationFileRequestSchema = v.object({ annotation_file: v.file() })

export type AnnotationFileRequest = v.InferOutput<typeof AnnotationFileRequestSchema>

export const AnnotationGuideReadSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    task_id: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
    project_id: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
    created_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    updated_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    markdown: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type AnnotationGuideRead = v.InferOutput<typeof AnnotationGuideReadSchema>

export const AnnotationGuideWriteRequestSchema = v.partial(
  v.object({
    task_id: v.nullable(v.pipe(v.number(), v.integer())),
    project_id: v.nullable(v.pipe(v.number(), v.integer())),
    markdown: v.string(),
  }),
)

export type AnnotationGuideWriteRequest = v.InferOutput<typeof AnnotationGuideWriteRequestSchema>

export const AnnotationTypeEnumSchema = v.pipe(
  v.picklist([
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
  v.description(
    '* `tag` - Tag\n* `rectangle` - Rectangle\n* `skeleton` - Skeleton\n* `skeleton_keypoint` - Skeleton Keypoint\n* `points` - Points\n* `polyline` - Polyline\n* `mask` - Mask\n* `polygon` - Polygon\n* `ellipse` - Ellipse',
  ),
)

export type AnnotationTypeEnum = v.InferOutput<typeof AnnotationTypeEnumSchema>

export const AssetReadSchema = v.object({
  uuid: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  filename: v.pipe(v.string(), v.maxCodePoints(1024)),
  created_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  owner: v.optional(BasicUserSchema),
  guide_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
})

export type AssetRead = v.InferOutput<typeof AssetReadSchema>

export const AssetWriteRequestSchema = v.object({
  guide_id: v.pipe(v.number(), v.integer()),
  file: v.pipe(v.file(), v.metadata({ writeOnly: true })),
})

export type AssetWriteRequest = v.InferOutput<typeof AssetWriteRequestSchema>

export const InputTypeEnumSchema = v.pipe(
  v.picklist(['checkbox', 'radio', 'number', 'text', 'select']),
  v.description(
    '* `checkbox` - CHECKBOX\n* `radio` - RADIO\n* `number` - NUMBER\n* `text` - TEXT\n* `select` - SELECT',
  ),
)

export type InputTypeEnum = v.InferOutput<typeof InputTypeEnumSchema>

export const AttributeSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(64)),
  mutable: v.boolean(),
  input_type: InputTypeEnumSchema,
  default_value: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
  values: v.array(v.pipe(v.string(), v.maxCodePoints(200))),
})

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const ComparatorEnumSchema = v.pipe(
  v.picklist(['exact', 'levenshtein']),
  v.description('* `exact` - exact\n* `levenshtein` - levenshtein'),
)

export type ComparatorEnum = v.InferOutput<typeof ComparatorEnumSchema>

export const AttributeComparisonDefaultRuleSchema = v.partial(
  v.object({
    enabled: v.nullable(v.boolean()),
    comparator: v.nullable(v.union([ComparatorEnumSchema, NullEnumSchema])),
    threshold: v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
  }),
)

export type AttributeComparisonDefaultRule = v.InferOutput<
  typeof AttributeComparisonDefaultRuleSchema
>

export const AttributeComparisonRuleSchema = v.object({
  spec_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('AttributeSpec id to override.')),
  enabled: v.boolean(),
  comparator: v.optional(v.nullable(v.union([ComparatorEnumSchema, NullEnumSchema]))),
  threshold: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1)))),
})

export type AttributeComparisonRule = v.InferOutput<typeof AttributeComparisonRuleSchema>

export const AttributeComparisonSchema = v.partial(
  v.object({
    default: v.nullable(AttributeComparisonDefaultRuleSchema),
    rules: v.array(AttributeComparisonRuleSchema),
  }),
)

export type AttributeComparison = v.InferOutput<typeof AttributeComparisonSchema>

export const AttributeComparisonDefaultRuleRequestSchema = v.partial(
  v.object({
    enabled: v.nullable(v.boolean()),
    comparator: v.nullable(v.union([ComparatorEnumSchema, NullEnumSchema])),
    threshold: v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
  }),
)

export type AttributeComparisonDefaultRuleRequest = v.InferOutput<
  typeof AttributeComparisonDefaultRuleRequestSchema
>

export const AttributeComparisonRuleRequestSchema = v.object({
  spec_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('AttributeSpec id to override.')),
  enabled: v.boolean(),
  comparator: v.optional(v.nullable(v.union([ComparatorEnumSchema, NullEnumSchema]))),
  threshold: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1)))),
})

export type AttributeComparisonRuleRequest = v.InferOutput<
  typeof AttributeComparisonRuleRequestSchema
>

export const AttributeComparisonRequestSchema = v.partial(
  v.object({
    default: v.nullable(AttributeComparisonDefaultRuleRequestSchema),
    rules: v.array(AttributeComparisonRuleRequestSchema),
  }),
)

export type AttributeComparisonRequest = v.InferOutput<typeof AttributeComparisonRequestSchema>

export const AttributeRequestSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  mutable: v.boolean(),
  input_type: InputTypeEnumSchema,
  default_value: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
  values: v.array(v.pipe(v.string(), v.maxCodePoints(200))),
  deleted: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Delete the attribute and all related annotation values.'),
      v.metadata({ writeOnly: true }),
    ),
  ),
})

export type AttributeRequest = v.InferOutput<typeof AttributeRequestSchema>

export const AttributeValSchema = v.object({
  spec_id: v.pipe(v.number(), v.integer()),
  value: v.pipe(v.string(), v.maxCodePoints(4096)),
})

export type AttributeVal = v.InferOutput<typeof AttributeValSchema>

export const AttributeValRequestSchema = v.object({
  spec_id: v.pipe(v.number(), v.integer()),
  value: v.pipe(v.string(), v.maxCodePoints(4096)),
})

export type AttributeValRequest = v.InferOutput<typeof AttributeValRequestSchema>

export const BasicOrganizationSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    slug: v.pipe(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)), v.metadata({ readOnly: true })),
  }),
)

export type BasicOrganization = v.InferOutput<typeof BasicOrganizationSchema>

export const BasicUserRequestSchema = v.object({
  username: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
    v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  ),
  first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
  last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
})

export type BasicUserRequest = v.InferOutput<typeof BasicUserRequestSchema>

export const BlankEnumSchema = v.literal('')

export type BlankEnum = v.InferOutput<typeof BlankEnumSchema>

export const ChapterMetadataSchema = v.partial(v.object({ title: v.string() }))

export type ChapterMetadata = v.InferOutput<typeof ChapterMetadataSchema>

export const ChapterSchema = v.object({
  id: v.pipe(v.number(), v.integer()),
  start: v.pipe(v.number(), v.integer()),
  stop: v.pipe(v.number(), v.integer()),
  metadata: ChapterMetadataSchema,
})

export type Chapter = v.InferOutput<typeof ChapterSchema>

export const ChunkTypeSchema = v.pipe(
  v.picklist(['video', 'imageset', 'audio_mp3']),
  v.description('* `video` - VIDEO\n* `imageset` - IMAGESET\n* `audio_mp3` - AUDIO_MP3'),
)

export type ChunkType = v.InferOutput<typeof ChunkTypeSchema>

export const EventSchema = v.object({
  scope: v.string(),
  obj_name: v.optional(v.nullable(v.string())),
  obj_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  obj_val: v.optional(v.nullable(v.string())),
  source: v.optional(v.nullable(v.string())),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  count: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  duration: v.optional(v.pipe(v.number(), v.integer()), 0),
  project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  task_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  job_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  user_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  user_name: v.optional(v.nullable(v.string())),
  user_email: v.optional(v.nullable(v.string())),
  org_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  org_slug: v.optional(v.nullable(v.string())),
  payload: v.optional(v.nullable(v.string())),
})

export type Event = v.InferOutput<typeof EventSchema>

export const ClientEventsSchema = v.object({
  events: v.optional(v.array(EventSchema), []),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ClientEvents = v.InferOutput<typeof ClientEventsSchema>

export const EventRequestSchema = v.object({
  scope: v.pipe(v.string(), v.minCodePoints(1)),
  obj_name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
  obj_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  obj_val: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
  source: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  count: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  duration: v.optional(v.pipe(v.number(), v.integer()), 0),
  project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  task_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  job_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  user_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  user_name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
  user_email: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
  org_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  org_slug: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
  payload: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type EventRequest = v.InferOutput<typeof EventRequestSchema>

export const ClientEventsRequestSchema = v.object({
  events: v.optional(v.array(EventRequestSchema), []),
  previous_event: v.optional(
    v.pipe(v.nullable(EventRequestSchema), v.metadata({ writeOnly: true })),
  ),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ClientEventsRequest = v.InferOutput<typeof ClientEventsRequestSchema>

export const FileInfoTypeEnumSchema = v.pipe(
  v.picklist(['REG', 'DIR']),
  v.description('* `REG` - REG\n* `DIR` - DIR'),
)

export type FileInfoTypeEnum = v.InferOutput<typeof FileInfoTypeEnumSchema>

export const FileInfoSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(1024)),
  type: FileInfoTypeEnumSchema,
  mime_type: v.pipe(v.string(), v.maxCodePoints(255)),
})

export type FileInfo = v.InferOutput<typeof FileInfoSchema>

export const CloudStorageContentSchema = v.object({
  next: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('This token is used to continue listing files in the bucket.'),
    ),
  ),
  content: v.array(FileInfoSchema),
})

export type CloudStorageContent = v.InferOutput<typeof CloudStorageContentSchema>

export const ProviderTypeEnumSchema = v.pipe(
  v.picklist(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE']),
  v.description(
    '* `AWS_S3_BUCKET` - Amazon S3\n* `AZURE_CONTAINER` - Azure Blob Storage\n* `GOOGLE_CLOUD_STORAGE` - Google Cloud Storage',
  ),
)

export type ProviderTypeEnum = v.InferOutput<typeof ProviderTypeEnumSchema>

export const CredentialsTypeEnumSchema = v.pipe(
  v.picklist([
    'KEY_SECRET_KEY_PAIR',
    'ACCOUNT_NAME_TOKEN_PAIR',
    'KEY_FILE_PATH',
    'ANONYMOUS_ACCESS',
    'CONNECTION_STRING',
  ]),
  v.description(
    '* `KEY_SECRET_KEY_PAIR` - KEY_SECRET_KEY_PAIR\n* `ACCOUNT_NAME_TOKEN_PAIR` - ACCOUNT_NAME_TOKEN_PAIR\n* `KEY_FILE_PATH` - KEY_FILE_PATH\n* `ANONYMOUS_ACCESS` - ANONYMOUS_ACCESS\n* `CONNECTION_STRING` - CONNECTION_STRING',
  ),
)

export type CredentialsTypeEnum = v.InferOutput<typeof CredentialsTypeEnumSchema>

export const CloudStorageReadSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  owner: v.optional(v.nullable(BasicUserSchema)),
  manifests: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(1024))), []),
  created_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updated_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  provider_type: ProviderTypeEnumSchema,
  resource: v.pipe(v.string(), v.maxCodePoints(222)),
  display_name: v.pipe(v.string(), v.maxCodePoints(63)),
  credentials_type: CredentialsTypeEnumSchema,
  specific_attributes: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
  description: v.optional(v.string()),
  organization: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
})

export type CloudStorageRead = v.InferOutput<typeof CloudStorageReadSchema>

export const CloudStorageWriteRequestSchema = v.object({
  provider_type: ProviderTypeEnumSchema,
  resource: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(222)),
  display_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
  owner: v.optional(BasicUserRequestSchema),
  credentials_type: CredentialsTypeEnumSchema,
  session_token: v.optional(v.pipe(v.string(), v.maxCodePoints(440))),
  account_name: v.optional(v.pipe(v.string(), v.maxCodePoints(24))),
  key: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
  secret_key: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  connection_string: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
  key_file: v.optional(v.file()),
  specific_attributes: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
  description: v.optional(v.string()),
  manifests: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
})

export type CloudStorageWriteRequest = v.InferOutput<typeof CloudStorageWriteRequestSchema>

export const CommentReadSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    issue: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    owner: v.nullable(BasicUserSchema),
    message: v.pipe(v.string(), v.metadata({ readOnly: true })),
    created_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    updated_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type CommentRead = v.InferOutput<typeof CommentReadSchema>

export const CommentWriteRequestSchema = v.object({
  issue: v.pipe(v.number(), v.integer()),
  message: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
})

export type CommentWriteRequest = v.InferOutput<typeof CommentWriteRequestSchema>

export const CommentsSummarySchema = v.object({
  count: v.optional(v.pipe(v.number(), v.integer()), 0),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type CommentsSummary = v.InferOutput<typeof CommentsSummarySchema>

export const ConsensusMergeCreateRequestSchema = v.partial(
  v.object({
    task_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ writeOnly: true })),
    job_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ writeOnly: true })),
  }),
)

export type ConsensusMergeCreateRequest = v.InferOutput<typeof ConsensusMergeCreateRequestSchema>

export const ConsensusSettingsSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    task_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    iou_threshold: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Pairwise annotation matching IoU threshold'),
    ),
  }),
)

export type ConsensusSettings = v.InferOutput<typeof ConsensusSettingsSchema>

export const CreatedViaEnumSchema = v.pipe(
  v.picklist(['registration', 'social', 'sso', 'ldap', 'invitation']),
  v.description(
    '* `registration` - Registration\n* `social` - Social\n* `sso` - SSO\n* `ldap` - LDAP\n* `invitation` - Invitation',
  ),
)

export type CreatedViaEnum = v.InferOutput<typeof CreatedViaEnumSchema>

export const CvatUsageReasonEnumSchema = v.pipe(
  v.picklist(['work_project', 'academic_research', 'teaching_or_coursework', 'personal_project']),
  v.description(
    '* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
  ),
)

export type CvatUsageReasonEnum = v.InferOutput<typeof CvatUsageReasonEnumSchema>

export const FileMetadataTypeEnumSchema = v.pipe(
  v.literal('file'),
  v.description('* `file` - file'),
)

export type FileMetadataTypeEnum = v.InferOutput<typeof FileMetadataTypeEnumSchema>

export const FileMetadataSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(1024)),
  type: v.optional(FileMetadataTypeEnumSchema, 'file'),
})

export type FileMetadata = v.InferOutput<typeof FileMetadataSchema>

export const RelatedImageMetadataTypeEnumSchema = v.pipe(
  v.literal('related_image'),
  v.description('* `related_image` - related_image'),
)

export type RelatedImageMetadataTypeEnum = v.InferOutput<typeof RelatedImageMetadataTypeEnumSchema>

export const RelatedImageMetadataSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(1024)),
  type: v.optional(RelatedImageMetadataTypeEnumSchema, 'related_image'),
  intrinsic_matrix: v.optional(
    v.pipe(v.array(v.pipe(v.array(v.number()), v.length(3))), v.length(3)),
  ),
  extrinsic_matrix: v.optional(
    v.pipe(v.array(v.pipe(v.array(v.number()), v.length(4))), v.length(3)),
  ),
})

export type RelatedImageMetadata = v.InferOutput<typeof RelatedImageMetadataSchema>

export const RelatedFileMetadataSchema = v.union([
  v.intersect([FileMetadataSchema, v.object({ type: v.literal('file') })]),
  v.intersect([RelatedImageMetadataSchema, v.object({ type: v.literal('related_image') })]),
])

export type RelatedFileMetadata = v.InferOutput<typeof RelatedFileMetadataSchema>

export const FrameMetaSchema = v.object({
  width: v.optional(v.pipe(v.number(), v.integer())),
  height: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(1024)),
  related_files: v.pipe(v.number(), v.integer()),
  related_files_metadata: v.optional(
    v.pipe(
      v.array(RelatedFileMetadataSchema),
      v.description('It is only included in job "meta" responses.'),
    ),
  ),
  has_related_context: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
})

export type FrameMeta = v.InferOutput<typeof FrameMetaSchema>

export const StorageTypeSchema = v.pipe(
  v.picklist(['cloud_storage', 'local', 'share']),
  v.description('* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL\n* `share` - SHARE'),
)

export type StorageType = v.InferOutput<typeof StorageTypeSchema>

export const DataMetaReadSchema = v.object({
  chapters: v.optional(v.nullable(v.array(ChapterSchema))),
  chunks_updated_date: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  chunk_size: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of frames included. Deleted frames do not affect this value.\n'),
      v.metadata({ readOnly: true }),
    ),
  ),
  image_quality: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
  start_frame: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  stop_frame: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  frame_filter: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  frames: v.nullable(v.array(FrameMetaSchema)),
  deleted_frames: v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
  included_frames: v.optional(
    v.pipe(
      v.nullable(v.array(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      v.description('A list of valid frame ids. The None value means all frames are included.\n'),
    ),
  ),
  storage: v.optional(v.pipe(StorageTypeSchema, v.metadata({ readOnly: true }))),
  cloud_storage_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
})

export type DataMetaRead = v.InferOutput<typeof DataMetaReadSchema>

export const StorageMethodSchema = v.pipe(
  v.picklist(['cache', 'file_system']),
  v.description('* `cache` - CACHE\n* `file_system` - FILE_SYSTEM'),
)

export type StorageMethod = v.InferOutput<typeof StorageMethodSchema>

export const SortingMethodSchema = v.pipe(
  v.picklist(['lexicographical', 'natural', 'predefined', 'random']),
  v.description(
    '* `lexicographical` - LEXICOGRAPHICAL\n* `natural` - NATURAL\n* `predefined` - PREDEFINED\n* `random` - RANDOM',
  ),
)

export type SortingMethod = v.InferOutput<typeof SortingMethodSchema>

export const ValidationModeSchema = v.pipe(
  v.picklist(['gt', 'gt_pool']),
  v.description('* `gt` - GT\n* `gt_pool` - GT_POOL'),
)

export type ValidationMode = v.InferOutput<typeof ValidationModeSchema>

export const FrameSelectionMethodSchema = v.pipe(
  v.picklist(['random_uniform', 'random_per_job', 'manual']),
  v.description(
    '* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
  ),
)

export type FrameSelectionMethod = v.InferOutput<typeof FrameSelectionMethodSchema>

export const ValidationParamsRequestSchema = v.object({
  mode: ValidationModeSchema,
  frame_selection_method: v.optional(FrameSelectionMethodSchema),
  random_seed: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
      ),
    ),
  ),
  frames: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      v.description(
        'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
      ),
      v.metadata({ writeOnly: true }),
    ),
  ),
  frame_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
      ),
    ),
  ),
  frame_share: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
      ),
    ),
  ),
  frames_per_job_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
      ),
    ),
  ),
  frames_per_job_share: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
      ),
    ),
  ),
})

export type ValidationParamsRequest = v.InferOutput<typeof ValidationParamsRequestSchema>

export const DataRequestSchema = v.pipe(
  v.object({
    chunk_size: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        v.description('Maximum number of frames per chunk'),
      ),
    ),
    image_quality: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          'Image quality to use during annotation, required for image and video-based tasks',
        ),
      ),
    ),
    start_frame: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        v.description('First frame index'),
      ),
    ),
    stop_frame: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        v.description('Last frame index'),
      ),
    ),
    frame_filter: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description("Frame filter. The only supported syntax is: 'step=N'"),
      ),
    ),
    client_files: v.pipe(
      v.optional(v.array(v.file()), []),
      v.description(
        '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
      ),
    ),
    server_files: v.pipe(
      v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
      v.description(
        '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
      ),
    ),
    remote_files: v.pipe(
      v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
      v.description(
        '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
      ),
    ),
    use_zip_chunks: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
      ),
    ),
    server_files_exclude: v.pipe(
      v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
      v.description(
        "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
      ),
    ),
    cloud_storage_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    use_cache: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
      ),
    ),
    copy_data: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
      ),
    ),
    storage_method: v.optional(StorageMethodSchema),
    sorting_method: v.optional(SortingMethodSchema),
    filename_pattern: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description(
          'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
        ),
      ),
    ),
    job_file_mapping: v.optional(
      v.pipe(
        v.array(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)))),
        v.description(
          '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    upload_file_order: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        v.description(
          'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
        ),
        v.metadata({ writeOnly: true }),
      ),
    ),
    validation_params: v.optional(v.nullable(ValidationParamsRequestSchema)),
  }),
  v.description(
    'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
  ),
)

export type DataRequest = v.InferOutput<typeof DataRequestSchema>

export const RqIdSchema = v.object({ rq_id: v.pipe(v.string(), v.description('Request id')) })

export type RqId = v.InferOutput<typeof RqIdSchema>

export const DataResponseSchema = v.union([RqIdSchema, v.file()])

export type DataResponse = v.InferOutput<typeof DataResponseSchema>

export const DatasetFileRequestSchema = v.object({ dataset_file: v.file() })

export type DatasetFileRequest = v.InferOutput<typeof DatasetFileRequestSchema>

export const DatasetFormatSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(64)),
  ext: v.pipe(v.string(), v.maxCodePoints(64)),
  version: v.pipe(v.string(), v.maxCodePoints(64)),
  enabled: v.boolean(),
  dimension: v.pipe(v.string(), v.maxCodePoints(2)),
})

export type DatasetFormat = v.InferOutput<typeof DatasetFormatSchema>

export const DatasetFormatsSchema = v.object({
  importers: v.array(DatasetFormatSchema),
  exporters: v.array(DatasetFormatSchema),
})

export type DatasetFormats = v.InferOutput<typeof DatasetFormatsSchema>

export const EventGroupSchema = v.partial(
  v.object({ display_name: v.pipe(v.string(), v.metadata({ readOnly: true })) }),
)

export type EventGroup = v.InferOutput<typeof EventGroupSchema>

export const WebhooksEventSchema = v.partial(
  v.object({
    key: v.pipe(v.string(), v.metadata({ readOnly: true })),
    group: v.pipe(EventGroupSchema, v.metadata({ readOnly: true })),
  }),
)

export type WebhooksEvent = v.InferOutput<typeof WebhooksEventSchema>

export const EventsSchema = v.object({
  webhook_type: AllWebhookTypeSchema,
  events: v.optional(v.pipe(v.array(WebhooksEventSchema), v.metadata({ readOnly: true }))),
})

export type Events = v.InferOutput<typeof EventsSchema>

export const EventsEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    '* `completed:request[calculate:quality]` - COMPLETED:REQUEST[CALCULATE:QUALITY]\n* `completed:request[create:task]` - COMPLETED:REQUEST[CREATE:TASK]\n* `completed:request[export:annotations]` - COMPLETED:REQUEST[EXPORT:ANNOTATIONS]\n* `completed:request[export:backup]` - COMPLETED:REQUEST[EXPORT:BACKUP]\n* `completed:request[export:dataset]` - COMPLETED:REQUEST[EXPORT:DATASET]\n* `completed:request[merge:job]` - COMPLETED:REQUEST[MERGE:JOB]\n* `completed:request[merge:task]` - COMPLETED:REQUEST[MERGE:TASK]\n* `create:comment` - CREATE:COMMENT\n* `create:invitation` - CREATE:INVITATION\n* `create:issue` - CREATE:ISSUE\n* `create:job` - CREATE:JOB\n* `create:membership` - CREATE:MEMBERSHIP\n* `create:organization` - CREATE:ORGANIZATION\n* `create:project` - CREATE:PROJECT\n* `create:task` - CREATE:TASK\n* `create:user` - CREATE:USER\n* `delete:comment` - DELETE:COMMENT\n* `delete:invitation` - DELETE:INVITATION\n* `delete:issue` - DELETE:ISSUE\n* `delete:job` - DELETE:JOB\n* `delete:membership` - DELETE:MEMBERSHIP\n* `delete:organization` - DELETE:ORGANIZATION\n* `delete:project` - DELETE:PROJECT\n* `delete:task` - DELETE:TASK\n* `delete:user` - DELETE:USER\n* `update:comment` - UPDATE:COMMENT\n* `update:issue` - UPDATE:ISSUE\n* `update:job` - UPDATE:JOB\n* `update:membership` - UPDATE:MEMBERSHIP\n* `update:organization` - UPDATE:ORGANIZATION\n* `update:project` - UPDATE:PROJECT\n* `update:task` - UPDATE:TASK\n* `update:user` - UPDATE:USER',
  ),
)

export type EventsEnum = v.InferOutput<typeof EventsEnumSchema>

export const ExtrapolationEnumSchema = v.pipe(
  v.literal('clamp'),
  v.description('* `clamp` - clamp'),
)

export type ExtrapolationEnum = v.InferOutput<typeof ExtrapolationEnumSchema>

export const FunctionCallParamsSchema = v.object({
  id: v.pipe(v.nullable(v.string()), v.description('The name of the function')),
  task: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('The id of the task')),
  job: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('The id of the job'))),
  threshold: v.nullable(v.number()),
})

export type FunctionCallParams = v.InferOutput<typeof FunctionCallParamsSchema>

export const FunctionCallSchema = v.object({
  id: v.pipe(v.string(), v.description('Request id')),
  function: FunctionCallParamsSchema,
  status: v.nullable(v.string()),
  progress: v.optional(v.nullable(v.pipe(v.number(), v.integer())), 0),
  enqueued: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  started: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ended: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  exc_info: v.optional(v.nullable(v.string())),
})

export type FunctionCall = v.InferOutput<typeof FunctionCallSchema>

export const SublabelMappingEntryRequestSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  attributes: v.optional(
    v.record(v.string(), v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
  ),
})

export type SublabelMappingEntryRequest = v.InferOutput<typeof SublabelMappingEntryRequestSchema>

export const LabelMappingEntryRequestSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  attributes: v.optional(v.record(v.string(), v.pipe(v.string(), v.minCodePoints(1)))),
  sublabels: v.optional(
    v.pipe(
      v.record(v.string(), SublabelMappingEntryRequestSchema),
      v.description('Label mapping for from the model to the task sublabels within a parent label'),
    ),
  ),
})

export type LabelMappingEntryRequest = v.InferOutput<typeof LabelMappingEntryRequestSchema>

export const FunctionCallRequestSchema = v.object({
  function: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The name of the function to execute'),
  ),
  task: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The id of the task to be annotated'),
  ),
  job: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('The id of the job to be annotated')),
  ),
  max_distance: v.optional(v.pipe(v.number(), v.integer())),
  threshold: v.optional(v.number()),
  cleanup: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether existing annotations should be removed'),
  ),
  convMaskToPoly: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Deprecated; use conv_mask_to_poly instead'),
      v.metadata({ writeOnly: true }),
    ),
  ),
  conv_mask_to_poly: v.optional(
    v.pipe(v.boolean(), v.description('Convert mask shapes to polygons')),
  ),
  mapping: v.optional(
    v.pipe(
      v.record(v.string(), LabelMappingEntryRequestSchema),
      v.description('Label mapping from the model to the task labels'),
    ),
  ),
  roi: v.optional(
    v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(4)),
      v.description('Region of interest as [xtl, ytl, xbr, ybr]'),
    ),
  ),
})

export type FunctionCallRequest = v.InferOutput<typeof FunctionCallRequestSchema>

export const GroundTruthJobCreateTypeEnumSchema = v.pipe(
  v.literal('ground_truth'),
  v.description('* `ground_truth` - GROUND_TRUTH'),
)

export type GroundTruthJobCreateTypeEnum = v.InferOutput<typeof GroundTruthJobCreateTypeEnumSchema>

export const GroundTruthJobCreateRequestSchema = v.object({
  assignee: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: GroundTruthJobCreateTypeEnumSchema,
  task_id: v.pipe(v.number(), v.integer()),
  frame_selection_method: v.optional(FrameSelectionMethodSchema),
  frames: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
      ),
    ),
  ),
  frame_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'The number of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
      ),
    ),
  ),
  frame_share: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The share of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
      ),
    ),
  ),
  frames_per_job_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'The number of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
      ),
    ),
  ),
  frames_per_job_share: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The share of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
      ),
    ),
  ),
  random_seed: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
      ),
    ),
  ),
})

export type GroundTruthJobCreateRequest = v.InferOutput<typeof GroundTruthJobCreateRequestSchema>

export const InputEnumSchema = v.pipe(
  v.literal('gt.shape_area'),
  v.description('* `gt.shape_area` - gt.shape_area'),
)

export type InputEnum = v.InferOutput<typeof InputEnumSchema>

export const RoleEnumSchema = v.pipe(
  v.picklist(['worker', 'supervisor', 'maintainer', 'owner']),
  v.description(
    '* `worker` - Worker\n* `supervisor` - Supervisor\n* `maintainer` - Maintainer\n* `owner` - Owner',
  ),
)

export type RoleEnum = v.InferOutput<typeof RoleEnumSchema>

export const InvitationReadSchema = v.object({
  key: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  owner: v.nullable(BasicUserSchema),
  role: RoleEnumSchema,
  user: BasicUserSchema,
  organization: v.pipe(v.number(), v.integer()),
  expired: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ readOnly: true }))),
  accepted: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  organization_info: BasicOrganizationSchema,
})

export type InvitationRead = v.InferOutput<typeof InvitationReadSchema>

export const InvitationWriteRequestSchema = v.object({
  role: RoleEnumSchema,
  email: v.pipe(v.string(), v.email(), v.minCodePoints(1)),
})

export type InvitationWriteRequest = v.InferOutput<typeof InvitationWriteRequestSchema>

export const IssueReadSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  frame: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  position: v.array(v.number()),
  job: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  owner: v.optional(v.nullable(BasicUserSchema)),
  assignee: v.optional(v.nullable(BasicUserSchema)),
  created_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updated_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  resolved: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  comments: CommentsSummarySchema,
})

export type IssueRead = v.InferOutput<typeof IssueReadSchema>

export const IssueWriteRequestSchema = v.object({
  frame: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  position: v.array(v.number()),
  job: v.pipe(v.number(), v.integer()),
  assignee: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  message: v.pipe(v.string(), v.minCodePoints(1)),
  resolved: v.optional(v.boolean()),
})

export type IssueWriteRequest = v.InferOutput<typeof IssueWriteRequestSchema>

export const IssuesSummarySchema = v.partial(
  v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  }),
)

export type IssuesSummary = v.InferOutput<typeof IssuesSummarySchema>

export const JobStatusSchema = v.pipe(
  v.picklist(['annotation', 'validation', 'completed']),
  v.description(
    '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `completed` - COMPLETED',
  ),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const JobStageSchema = v.pipe(
  v.picklist(['annotation', 'validation', 'acceptance']),
  v.description(
    '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `acceptance` - ACCEPTANCE',
  ),
)

export type JobStage = v.InferOutput<typeof JobStageSchema>

export const OperationStatusSchema = v.pipe(
  v.picklist(['new', 'in progress', 'completed', 'rejected']),
  v.description(
    '* `new` - NEW\n* `in progress` - IN_PROGRESS\n* `completed` - COMPLETED\n* `rejected` - REJECTED',
  ),
)

export type OperationStatus = v.InferOutput<typeof OperationStatusSchema>

export const LabelsSummarySchema = v.partial(
  v.object({ url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })) }),
)

export type LabelsSummary = v.InferOutput<typeof LabelsSummarySchema>

export const JobTypeSchema = v.pipe(
  v.picklist(['annotation', 'ground_truth', 'replica']),
  v.description(
    '* `annotation` - ANNOTATION\n* `ground_truth` - GROUND_TRUTH\n* `replica` - REPLICA',
  ),
)

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const LocationEnumSchema = v.pipe(
  v.picklist(['cloud_storage', 'local']),
  v.description('* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL'),
)

export type LocationEnum = v.InferOutput<typeof LocationEnumSchema>

export const StorageSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    location: LocationEnumSchema,
    cloud_storage_id: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Storage = v.InferOutput<typeof StorageSchema>

export const JobReadSchema = v.object({
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  task_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  task_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true }))),
  project_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  project_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true }))),
  assignee: v.optional(v.pipe(v.nullable(BasicUserSchema), v.metadata({ readOnly: true }))),
  guide_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  dimension: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mode: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  media_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  bug_tracker: v.optional(
    v.pipe(v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))), v.metadata({ readOnly: true })),
  ),
  status: v.optional(v.pipe(JobStatusSchema, v.metadata({ readOnly: true }))),
  stage: v.optional(v.pipe(JobStageSchema, v.metadata({ readOnly: true }))),
  state: v.optional(v.pipe(OperationStatusSchema, v.metadata({ readOnly: true }))),
  frame_count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  start_frame: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
  ),
  stop_frame: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
  ),
  data_chunk_size: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.metadata({ readOnly: true }),
    ),
  ),
  data_compressed_chunk_type: v.optional(v.pipe(ChunkTypeSchema, v.metadata({ readOnly: true }))),
  data_original_chunk_type: v.optional(v.pipe(ChunkTypeSchema, v.metadata({ readOnly: true }))),
  created_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updated_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  issues: IssuesSummarySchema,
  labels: LabelsSummarySchema,
  type: v.optional(v.pipe(JobTypeSchema, v.metadata({ readOnly: true }))),
  organization: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  target_storage: v.optional(v.nullable(StorageSchema)),
  source_storage: v.optional(v.nullable(StorageSchema)),
  assignee_updated_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  parent_job_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  replicas_count: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
})

export type JobRead = v.InferOutput<typeof JobReadSchema>

export const JobValidationLayoutReadSchema = v.partial(
  v.object({
    honeypot_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
    honeypot_frames: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('The list of frame ids for honeypots in the job\n'),
    ),
    honeypot_real_frames: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('The list of real (validation) frame ids for honeypots in the job\n'),
    ),
  }),
)

export type JobValidationLayoutRead = v.InferOutput<typeof JobValidationLayoutReadSchema>

export const ReplicaJobCreateTypeEnumSchema = v.pipe(
  v.literal('replica'),
  v.description('* `replica` - REPLICA'),
)

export type ReplicaJobCreateTypeEnum = v.InferOutput<typeof ReplicaJobCreateTypeEnumSchema>

export const ReplicaJobCreateRequestSchema = v.object({
  assignee: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  type: ReplicaJobCreateTypeEnumSchema,
  task_id: v.pipe(v.number(), v.integer()),
  parent_job_id: v.pipe(v.number(), v.integer()),
})

export type ReplicaJobCreateRequest = v.InferOutput<typeof ReplicaJobCreateRequestSchema>

export const JobWriteRequestSchema = v.union([
  v.intersect([GroundTruthJobCreateRequestSchema, v.object({ type: v.literal('ground_truth') })]),
  v.intersect([ReplicaJobCreateRequestSchema, v.object({ type: v.literal('replica') })]),
])

export type JobWriteRequest = v.InferOutput<typeof JobWriteRequestSchema>

export const JobsSummarySchema = v.object({
  count: v.optional(v.pipe(v.number(), v.integer()), 0),
  completed: v.nullable(v.pipe(v.number(), v.integer())),
  validation: v.nullable(v.pipe(v.number(), v.integer())),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type JobsSummary = v.InferOutput<typeof JobsSummarySchema>

export const LabelTypeSchema = v.pipe(
  v.picklist([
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
  v.description(
    '* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  ),
)

export type LabelType = v.InferOutput<typeof LabelTypeSchema>

export const SublabelSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(64)),
  color: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
      ),
    ),
  ),
  attributes: v.pipe(
    v.optional(v.array(AttributeSchema), []),
    v.description(
      'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    ),
  ),
  type: v.optional(
    v.pipe(
      LabelTypeSchema,
      v.description(
        'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
      ),
    ),
  ),
  has_parent: v.optional(v.boolean()),
})

export type Sublabel = v.InferOutput<typeof SublabelSchema>

export const LabelSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.maxCodePoints(64)),
  color: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
      ),
    ),
  ),
  attributes: v.pipe(
    v.optional(v.array(AttributeSchema), []),
    v.description(
      'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    ),
  ),
  type: v.optional(
    v.pipe(
      LabelTypeSchema,
      v.description(
        'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
      ),
    ),
  ),
  svg: v.optional(v.string()),
  sublabels: v.optional(v.array(SublabelSchema)),
  project_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  task_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  parent_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  has_parent: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
})

export type Label = v.InferOutput<typeof LabelSchema>

export const LabeledImageSchema = v.object({
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.string(), 'manual'),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
  attributes: v.optional(v.array(AttributeValSchema), []),
})

export type LabeledImage = v.InferOutput<typeof LabeledImageSchema>

export const SubLabeledShapeSchema = v.object({
  type: ShapeTypeSchema,
  occluded: v.optional(v.boolean(), false),
  outside: v.optional(v.boolean(), false),
  z_order: v.optional(v.pipe(v.number(), v.integer()), 0),
  rotation: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(360)), 0),
  points: v.optional(v.array(v.number())),
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.string(), 'manual'),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
  attributes: v.optional(v.array(AttributeValSchema), []),
  score: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
})

export type SubLabeledShape = v.InferOutput<typeof SubLabeledShapeSchema>

export const LabeledShapeSchema = v.object({
  type: ShapeTypeSchema,
  occluded: v.optional(v.boolean(), false),
  outside: v.optional(v.boolean(), false),
  z_order: v.optional(v.pipe(v.number(), v.integer()), 0),
  rotation: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(360)), 0),
  points: v.optional(v.array(v.number())),
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.string(), 'manual'),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
  attributes: v.optional(v.array(AttributeValSchema), []),
  score: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
  elements: v.optional(v.array(SubLabeledShapeSchema)),
})

export type LabeledShape = v.InferOutput<typeof LabeledShapeSchema>

export const TrackedShapeSchema = v.object({
  type: ShapeTypeSchema,
  occluded: v.optional(v.boolean(), false),
  outside: v.optional(v.boolean(), false),
  z_order: v.optional(v.pipe(v.number(), v.integer()), 0),
  rotation: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(360)), 0),
  points: v.optional(v.array(v.number())),
  attributes: v.optional(v.array(AttributeValSchema), []),
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
})

export type TrackedShape = v.InferOutput<typeof TrackedShapeSchema>

export const SubLabeledTrackSchema = v.object({
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.string(), 'manual'),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
  attributes: v.optional(v.array(AttributeValSchema), []),
  shapes: v.array(TrackedShapeSchema),
})

export type SubLabeledTrack = v.InferOutput<typeof SubLabeledTrackSchema>

export const LabeledTrackSchema = v.object({
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.string(), 'manual'),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
  attributes: v.optional(v.array(AttributeValSchema), []),
  shapes: v.array(TrackedShapeSchema),
  elements: v.optional(v.array(SubLabeledTrackSchema)),
})

export type LabeledTrack = v.InferOutput<typeof LabeledTrackSchema>

export const LabeledIntervalSchema = v.object({
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.string(), 'manual'),
  attributes: v.optional(v.array(AttributeValSchema), []),
  score: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
  start: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('Must be within the task frame bounds.'),
  ),
  stop: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    v.description('Exclusive interval end. May be one greater than the task stop frame.'),
  ),
})

export type LabeledInterval = v.InferOutput<typeof LabeledIntervalSchema>

export const LabeledDataSchema = v.object({
  version: v.optional(v.pipe(v.number(), v.integer()), 0),
  tags: v.optional(v.array(LabeledImageSchema), []),
  shapes: v.optional(v.array(LabeledShapeSchema), []),
  tracks: v.optional(v.array(LabeledTrackSchema), []),
  intervals: v.optional(v.array(LabeledIntervalSchema), []),
})

export type LabeledData = v.InferOutput<typeof LabeledDataSchema>

export const LabeledImageRequestSchema = v.object({
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
  attributes: v.optional(v.array(AttributeValRequestSchema), []),
})

export type LabeledImageRequest = v.InferOutput<typeof LabeledImageRequestSchema>

export const SubLabeledShapeRequestSchema = v.object({
  type: ShapeTypeSchema,
  occluded: v.optional(v.boolean(), false),
  outside: v.optional(v.boolean(), false),
  z_order: v.optional(v.pipe(v.number(), v.integer()), 0),
  rotation: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(360)), 0),
  points: v.optional(v.array(v.number())),
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
  attributes: v.optional(v.array(AttributeValRequestSchema), []),
  score: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
})

export type SubLabeledShapeRequest = v.InferOutput<typeof SubLabeledShapeRequestSchema>

export const LabeledShapeRequestSchema = v.object({
  type: ShapeTypeSchema,
  occluded: v.optional(v.boolean(), false),
  outside: v.optional(v.boolean(), false),
  z_order: v.optional(v.pipe(v.number(), v.integer()), 0),
  rotation: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(360)), 0),
  points: v.optional(v.array(v.number())),
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
  attributes: v.optional(v.array(AttributeValRequestSchema), []),
  score: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
  elements: v.optional(v.array(SubLabeledShapeRequestSchema)),
})

export type LabeledShapeRequest = v.InferOutput<typeof LabeledShapeRequestSchema>

export const TrackedShapeRequestSchema = v.object({
  type: ShapeTypeSchema,
  occluded: v.optional(v.boolean(), false),
  outside: v.optional(v.boolean(), false),
  z_order: v.optional(v.pipe(v.number(), v.integer()), 0),
  rotation: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(360)), 0),
  points: v.optional(v.array(v.number())),
  attributes: v.optional(v.array(AttributeValRequestSchema), []),
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
})

export type TrackedShapeRequest = v.InferOutput<typeof TrackedShapeRequestSchema>

export const SubLabeledTrackRequestSchema = v.object({
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
  attributes: v.optional(v.array(AttributeValRequestSchema), []),
  shapes: v.array(TrackedShapeRequestSchema),
})

export type SubLabeledTrackRequest = v.InferOutput<typeof SubLabeledTrackRequestSchema>

export const LabeledTrackRequestSchema = v.object({
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
  frame: v.pipe(v.number(), v.integer(), v.minValue(0)),
  attributes: v.optional(v.array(AttributeValRequestSchema), []),
  shapes: v.array(TrackedShapeRequestSchema),
  elements: v.optional(v.array(SubLabeledTrackRequestSchema)),
})

export type LabeledTrackRequest = v.InferOutput<typeof LabeledTrackRequestSchema>

export const LabeledIntervalRequestSchema = v.object({
  id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  label_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
  group: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), 0),
  source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
  attributes: v.optional(v.array(AttributeValRequestSchema), []),
  score: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 1),
  start: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('Must be within the task frame bounds.'),
  ),
  stop: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    v.description('Exclusive interval end. May be one greater than the task stop frame.'),
  ),
})

export type LabeledIntervalRequest = v.InferOutput<typeof LabeledIntervalRequestSchema>

export const LabeledDataRequestSchema = v.object({
  version: v.optional(v.pipe(v.number(), v.integer()), 0),
  tags: v.optional(v.array(LabeledImageRequestSchema), []),
  shapes: v.optional(v.array(LabeledShapeRequestSchema), []),
  tracks: v.optional(v.array(LabeledTrackRequestSchema), []),
  intervals: v.optional(v.array(LabeledIntervalRequestSchema), []),
})

export type LabeledDataRequest = v.InferOutput<typeof LabeledDataRequestSchema>

export const LoginSerializerExRequestSchema = v.object({
  username: v.optional(v.string()),
  email: v.optional(v.pipe(v.string(), v.email())),
  password: v.pipe(v.string(), v.minCodePoints(1)),
})

export type LoginSerializerExRequest = v.InferOutput<typeof LoginSerializerExRequestSchema>

export const MembershipReadSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  user: BasicUserSchema,
  organization: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  is_active: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  joined_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  role: v.optional(v.pipe(RoleEnumSchema, v.metadata({ readOnly: true }))),
  invitation: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true }))),
})

export type MembershipRead = v.InferOutput<typeof MembershipReadSchema>

export const PlannedActivitiesEnumSchema = v.pipe(
  v.picklist([
    'set_up_projects',
    'annotate_data',
    'review_quality',
    'manage_annotators',
    'connect_models',
    'evaluate_for_organization',
  ]),
  v.description(
    '* `set_up_projects` - set_up_projects\n* `annotate_data` - annotate_data\n* `review_quality` - review_quality\n* `manage_annotators` - manage_annotators\n* `connect_models` - connect_models\n* `evaluate_for_organization` - evaluate_for_organization',
  ),
)

export type PlannedActivitiesEnum = v.InferOutput<typeof PlannedActivitiesEnumSchema>

export const UserSchema = v.object({
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  username: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.maxCodePoints(150)),
    v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  ),
  first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
  last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
  email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
  groups: v.array(v.string()),
  is_staff: v.optional(
    v.pipe(v.boolean(), v.description('Designates whether the user can log into this admin site.')),
  ),
  is_superuser: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Designates that this user has all permissions without explicitly assigning them.',
      ),
    ),
  ),
  is_active: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      ),
    ),
  ),
  last_login: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  date_joined: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  has_analytics_access: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ readOnly: true }))),
  cvat_usage_reason: v.optional(
    v.pipe(
      v.union([CvatUsageReasonEnumSchema, BlankEnumSchema]),
      v.description(
        'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
      ),
    ),
  ),
  primary_role: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('A predefined role code or custom role text.'),
    ),
  ),
  planned_activities: v.optional(
    v.pipe(
      v.pipe(v.array(PlannedActivitiesEnumSchema), v.maxLength(6)),
      v.description('Predefined activity codes selected by the user.'),
    ),
  ),
  data_types: v.optional(
    v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(255))), v.maxLength(6)),
      v.description('Predefined data type codes and optionally one custom value.'),
    ),
  ),
  discovery_source: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('A predefined discovery source code or custom text.'),
    ),
  ),
  email_verified: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ readOnly: true }))),
  created_via: v.optional(
    v.pipe(
      v.nullable(v.union([CreatedViaEnumSchema, NullEnumSchema])),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type User = v.InferOutput<typeof UserSchema>

export const MetaUserSchema = v.union([UserSchema, BasicUserSchema])

export type MetaUser = v.InferOutput<typeof MetaUserSchema>

export const OnlineFunctionCallRequestSchema = v.partial(
  v.object({ job: v.pipe(v.number(), v.integer()), task: v.pipe(v.number(), v.integer()) }),
)

export type OnlineFunctionCallRequest = v.InferOutput<typeof OnlineFunctionCallRequestSchema>

export const OrganizationReadSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  slug: v.optional(
    v.pipe(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)), v.metadata({ readOnly: true })),
  ),
  name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  description: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updated_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  contact: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  owner: v.nullable(BasicUserSchema),
})

export type OrganizationRead = v.InferOutput<typeof OrganizationReadSchema>

export const OrganizationWriteRequestSchema = v.object({
  slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(16)),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  description: v.optional(v.string()),
  contact: v.optional(v.any()),
})

export type OrganizationWriteRequest = v.InferOutput<typeof OrganizationWriteRequestSchema>

export const PaginatedAccessTokenReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(AccessTokenReadSchema),
})

export type PaginatedAccessTokenReadList = v.InferOutput<typeof PaginatedAccessTokenReadListSchema>

export const PaginatedAnnotationConflictListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(AnnotationConflictSchema),
})

export type PaginatedAnnotationConflictList = v.InferOutput<
  typeof PaginatedAnnotationConflictListSchema
>

export const PaginatedCloudStorageReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(CloudStorageReadSchema),
})

export type PaginatedCloudStorageReadList = v.InferOutput<
  typeof PaginatedCloudStorageReadListSchema
>

export const PaginatedCommentReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(CommentReadSchema),
})

export type PaginatedCommentReadList = v.InferOutput<typeof PaginatedCommentReadListSchema>

export const PaginatedConsensusSettingsListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(ConsensusSettingsSchema),
})

export type PaginatedConsensusSettingsList = v.InferOutput<
  typeof PaginatedConsensusSettingsListSchema
>

export const PaginatedInvitationReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(InvitationReadSchema),
})

export type PaginatedInvitationReadList = v.InferOutput<typeof PaginatedInvitationReadListSchema>

export const PaginatedIssueReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(IssueReadSchema),
})

export type PaginatedIssueReadList = v.InferOutput<typeof PaginatedIssueReadListSchema>

export const PaginatedJobReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(JobReadSchema),
})

export type PaginatedJobReadList = v.InferOutput<typeof PaginatedJobReadListSchema>

export const PaginatedLabelListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(LabelSchema),
})

export type PaginatedLabelList = v.InferOutput<typeof PaginatedLabelListSchema>

export const PaginatedMembershipReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(MembershipReadSchema),
})

export type PaginatedMembershipReadList = v.InferOutput<typeof PaginatedMembershipReadListSchema>

export const PaginatedMetaUserListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(MetaUserSchema),
})

export type PaginatedMetaUserList = v.InferOutput<typeof PaginatedMetaUserListSchema>

export const PaginatedOrganizationReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(OrganizationReadSchema),
})

export type PaginatedOrganizationReadList = v.InferOutput<
  typeof PaginatedOrganizationReadListSchema
>

export const TasksSummarySchema = v.object({
  count: v.optional(v.pipe(v.number(), v.integer()), 0),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
})

export type TasksSummary = v.InferOutput<typeof TasksSummarySchema>

export const ProjectReadSchema = v.object({
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  owner: v.optional(v.pipe(v.nullable(BasicUserSchema), v.metadata({ readOnly: true }))),
  assignee: v.optional(v.pipe(v.nullable(BasicUserSchema), v.metadata({ readOnly: true }))),
  guide_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  bug_tracker: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  task_subsets: v.optional(v.pipe(v.array(v.string()), v.metadata({ readOnly: true }))),
  created_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updated_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  status: v.optional(v.pipe(JobStatusSchema, v.metadata({ readOnly: true }))),
  dimension: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true }))),
  organization: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.metadata({ deprecated: true, readOnly: true }),
    ),
  ),
  organization_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  target_storage: v.optional(v.pipe(v.nullable(StorageSchema), v.metadata({ readOnly: true }))),
  source_storage: v.optional(v.pipe(v.nullable(StorageSchema), v.metadata({ readOnly: true }))),
  tasks: TasksSummarySchema,
  labels: LabelsSummarySchema,
  assignee_updated_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type ProjectRead = v.InferOutput<typeof ProjectReadSchema>

export const PaginatedProjectReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(ProjectReadSchema),
})

export type PaginatedProjectReadList = v.InferOutput<typeof PaginatedProjectReadListSchema>

export const QualityReportTargetSchema = v.pipe(
  v.picklist(['job', 'task', 'project']),
  v.description('* `job` - JOB\n* `task` - TASK\n* `project` - PROJECT'),
)

export type QualityReportTarget = v.InferOutput<typeof QualityReportTargetSchema>

export const QualityReportTasksSummarySchema = v.object({
  total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total task count')),
  custom: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tasks with individual settings')),
  not_configured: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Tasks with validation not configured'),
  ),
  excluded: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tasks excluded by filters')),
  included: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Included task count = total - custom - non_configured - excluded'),
  ),
  completed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Tasks with all enabled requirements met'),
  ),
})

export type QualityReportTasksSummary = v.InferOutput<typeof QualityReportTasksSummarySchema>

export const QualityReportJobsSummarySchema = v.object({
  total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Non-GT jobs in included tasks')),
  excluded: v.pipe(v.pipe(v.number(), v.integer()), v.description('Jobs excluded by filters')),
  not_checkable: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Included jobs without validation frames'),
  ),
  included: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Included job count = total - excluded'),
  ),
  completed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Jobs with all enabled requirements met'),
  ),
})

export type QualityReportJobsSummary = v.InferOutput<typeof QualityReportJobsSummarySchema>

export const QualityTargetMetricSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    '* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
  ),
)

export type QualityTargetMetric = v.InferOutput<typeof QualityTargetMetricSchema>

export const QualityReportScoreComponentsSchema = v.object({
  valid_count: v.pipe(v.number(), v.integer()),
  missing_count: v.pipe(v.number(), v.integer()),
  extra_count: v.pipe(v.number(), v.integer()),
})

export type QualityReportScoreComponents = v.InferOutput<typeof QualityReportScoreComponentsSchema>

export const QualityReportRequirementCalculationStatusEnumSchema = v.pipe(
  v.picklist(['computed', 'not_computed']),
  v.description('* `computed` - computed\n* `not_computed` - not_computed'),
)

export type QualityReportRequirementCalculationStatusEnum = v.InferOutput<
  typeof QualityReportRequirementCalculationStatusEnumSchema
>

export const ReasonEnumSchema = v.pipe(
  v.picklist(['no_annotations', 'filter_no_matches', 'required_attributes_missing']),
  v.description(
    '* `no_annotations` - no_annotations\n* `filter_no_matches` - filter_no_matches\n* `required_attributes_missing` - required_attributes_missing',
  ),
)

export type ReasonEnum = v.InferOutput<typeof ReasonEnumSchema>

export const QualityReportRequirementCalculationSchema = v.object({
  status: QualityReportRequirementCalculationStatusEnumSchema,
  reason: v.optional(v.nullable(v.union([ReasonEnumSchema, NullEnumSchema]))),
})

export type QualityReportRequirementCalculation = v.InferOutput<
  typeof QualityReportRequirementCalculationSchema
>

export const QualityReportRequirementSummaryItemSchema = v.object({
  requirement_id: v.nullable(v.pipe(v.number(), v.integer())),
  name: v.string(),
  metric: QualityTargetMetricSchema,
  score: v.nullable(v.number()),
  score_components: QualityReportScoreComponentsSchema,
  calculation: QualityReportRequirementCalculationSchema,
  threshold: v.number(),
})

export type QualityReportRequirementSummaryItem = v.InferOutput<
  typeof QualityReportRequirementSummaryItemSchema
>

export const QualityReportRequirementsSummarySchema = v.object({
  total: v.pipe(v.number(), v.integer()),
  enabled: v.pipe(v.number(), v.integer()),
  completed: v.pipe(v.number(), v.integer()),
  not_computed: v.pipe(v.number(), v.integer()),
  items: v.array(QualityReportRequirementSummaryItemSchema),
})

export type QualityReportRequirementsSummary = v.InferOutput<
  typeof QualityReportRequirementsSummarySchema
>

export const QualityReportSummarySchema = v.object({
  total_frames: v.pipe(v.number(), v.integer()),
  validation_frames: v.pipe(v.number(), v.integer()),
  validation_frame_share: v.number(),
  conflict_count: v.pipe(v.number(), v.integer()),
  error_count: v.pipe(v.number(), v.integer()),
  conflicts_by_type: v.record(v.string(), v.pipe(v.number(), v.integer())),
  tasks: v.optional(
    v.pipe(QualityReportTasksSummarySchema, v.description('Included only in project reports')),
  ),
  jobs: v.optional(
    v.pipe(
      QualityReportJobsSummarySchema,
      v.description('Included only in task and project reports'),
    ),
  ),
  requirements: v.optional(QualityReportRequirementsSummarySchema),
})

export type QualityReportSummary = v.InferOutput<typeof QualityReportSummarySchema>

export const QualityReportSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  job_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  task_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  project_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  parent_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  target: QualityReportTargetSchema,
  summary: QualityReportSummarySchema,
  created_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  target_last_updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  gt_last_updated: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  assignee: v.optional(v.pipe(v.nullable(BasicUserSchema), v.metadata({ readOnly: true }))),
})

export type QualityReport = v.InferOutput<typeof QualityReportSchema>

export const PaginatedQualityReportListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(QualityReportSchema),
})

export type PaginatedQualityReportList = v.InferOutput<typeof PaginatedQualityReportListSchema>

export const SimilarityMetricEnumSchema = v.pipe(
  v.picklist(['iou', 'oks', 'boundary_f', 'equality']),
  v.description(
    '* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality',
  ),
)

export type SimilarityMetricEnum = v.InferOutput<typeof SimilarityMetricEnumSchema>

export const SimilarityThresholdPolicyTypeEnumSchema = v.pipe(
  v.literal('iou'),
  v.description('* `iou` - iou'),
)

export type SimilarityThresholdPolicyTypeEnum = v.InferOutput<
  typeof SimilarityThresholdPolicyTypeEnumSchema
>

export const SimilarityThresholdPolicyModeEnumSchema = v.pipe(
  v.picklist(['constant', 'linear']),
  v.description('* `constant` - constant\n* `linear` - linear'),
)

export type SimilarityThresholdPolicyModeEnum = v.InferOutput<
  typeof SimilarityThresholdPolicyModeEnumSchema
>

export const ThresholdPolicyPointSchema = v.object({
  x: v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description('Finite GT shape area in px², strictly greater than zero.'),
  ),
  y: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
})

export type ThresholdPolicyPoint = v.InferOutput<typeof ThresholdPolicyPointSchema>

export const SimilarityThresholdPolicySchema = v.pipe(
  v.object({
    type: v.optional(
      v.pipe(
        SimilarityThresholdPolicyTypeEnumSchema,
        v.description(
          'Threshold type. Omitted type is accepted as IoU for compatibility; responses always include it.\n\n* `iou` - iou',
        ),
      ),
    ),
    mode: SimilarityThresholdPolicyModeEnumSchema,
    value: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
    input: v.optional(InputEnumSchema),
    extrapolation: v.optional(ExtrapolationEnumSchema),
    points: v.optional(
      v.pipe(
        v.array(ThresholdPolicyPointSchema),
        v.description('Required in linear mode: 2-200 points sorted by unique positive GT area.'),
      ),
    ),
  }),
  v.description(
    'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
  ),
)

export type SimilarityThresholdPolicy = v.InferOutput<typeof SimilarityThresholdPolicySchema>

export const QualityPointSizeBaseSchema = v.pipe(
  v.picklist(['image_size', 'group_bbox_size']),
  v.description('* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE'),
)

export type QualityPointSizeBase = v.InferOutput<typeof QualityPointSizeBaseSchema>

export const QualityRequirementListItemSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    settings_id: v.pipe(v.number(), v.integer()),
    task_id: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
    project_id: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
    name: v.pipe(v.string(), v.maxCodePoints(250)),
    is_base: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    sort_order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filter: v.string(),
    enabled: v.boolean(),
    annotation_type: v.nullable(
      v.union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
    ),
    metric: v.pipe(
      v.nullable(v.union([QualityTargetMetricSchema, NullEnumSchema])),
      v.description(
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
      ),
    ),
    required_score: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        'Defines the minimal quality requirements in terms of the selected target metric.',
      ),
    ),
    parent_requirement: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The parent requirement. Child requirements inherit comparison settings from it.',
      ),
    ),
    similarity_metric: v.pipe(
      v.nullable(v.union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])),
      v.description(
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
      ),
    ),
    iou_threshold: v.pipe(
      v.nullable(
        v.union([
          v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          SimilarityThresholdPolicySchema,
        ]),
      ),
      v.description(
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
      ),
    ),
    oks_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      ),
    ),
    boundary_f_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      ),
    ),
    boundary_f_tolerance: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0))),
      v.description(
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      ),
    ),
    point_size: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      ),
    ),
    point_size_base: v.pipe(
      v.nullable(v.union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])),
      v.description(
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
      ),
    ),
    line_thickness: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      ),
    ),
    match_orientation: v.pipe(
      v.nullable(v.boolean()),
      v.description('Enables or disables polyline orientation comparison'),
    ),
    line_orientation_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      ),
    ),
    match_groups: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      ),
    ),
    group_match_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      ),
    ),
    check_covered_annotations: v.pipe(
      v.nullable(v.boolean()),
      v.description('Check for partially-covered annotations, useful in segmentation tasks\n'),
    ),
    object_visibility_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      ),
    ),
    panoptic_comparison: v.pipe(
      v.nullable(v.boolean()),
      v.description('Use only the visible part of the masks and polygons in comparisons\n'),
    ),
    attribute_comparison: v.pipe(
      v.nullable(AttributeComparisonSchema),
      v.description(
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
      ),
    ),
    created_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    updated_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type QualityRequirementListItem = v.InferOutput<typeof QualityRequirementListItemSchema>

export const PaginatedQualityRequirementListItemListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(QualityRequirementListItemSchema),
})

export type PaginatedQualityRequirementListItemList = v.InferOutput<
  typeof PaginatedQualityRequirementListItemListSchema
>

export const QualitySettingsSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    task_id: v.nullable(v.pipe(v.number(), v.integer())),
    project_id: v.nullable(v.pipe(v.number(), v.integer())),
    job_filter: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description(
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
      ),
    ),
    inherit: v.pipe(
      v.boolean(),
      v.description(
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
      ),
    ),
    max_validations_per_job: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description(
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
      ),
    ),
    requirements: v.array(QualityRequirementListItemSchema),
    created_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    updated_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type QualitySettings = v.InferOutput<typeof QualitySettingsSchema>

export const PaginatedQualitySettingsListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(QualitySettingsSchema),
})

export type PaginatedQualitySettingsList = v.InferOutput<typeof PaginatedQualitySettingsListSchema>

export const RequestStatusSchema = v.pipe(
  v.picklist(['queued', 'started', 'failed', 'finished']),
  v.description(
    '* `queued` - Queued\n* `started` - Started\n* `failed` - Failed\n* `finished` - Finished',
  ),
)

export type RequestStatus = v.InferOutput<typeof RequestStatusSchema>

export const RequestDataOperationSchema = v.object({
  type: v.string(),
  target: v.string(),
  project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  task_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  job_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  org_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  format: v.optional(v.nullable(v.string())),
  function_id: v.optional(v.nullable(v.string())),
  lightweight: v.optional(v.nullable(v.boolean())),
})

export type RequestDataOperation = v.InferOutput<typeof RequestDataOperationSchema>

export const UserIdentifiersSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  username: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.maxCodePoints(150)),
    v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  ),
})

export type UserIdentifiers = v.InferOutput<typeof UserIdentifiersSchema>

export const RequestSchema = v.object({
  status: RequestStatusSchema,
  message: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  id: v.string(),
  operation: RequestDataOperationSchema,
  progress: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_date: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  started_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  finished_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  expiry_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  owner: v.optional(v.pipe(UserIdentifiersSchema, v.metadata({ readOnly: true }))),
  result_url: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
  result_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type Request = v.InferOutput<typeof RequestSchema>

export const PaginatedRequestListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(RequestSchema),
})

export type PaginatedRequestList = v.InferOutput<typeof PaginatedRequestListSchema>

export const TaskReadSchema = v.object({
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  project_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true }))),
  owner: v.optional(v.nullable(BasicUserSchema)),
  assignee: v.optional(v.nullable(BasicUserSchema)),
  bug_tracker: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updated_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  overlap: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  segment_size: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  initial_replicas: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  ),
  status: v.optional(v.pipe(JobStatusSchema, v.metadata({ readOnly: true }))),
  data_chunk_size: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.metadata({ readOnly: true }),
    ),
  ),
  data_original_chunk_type: v.optional(v.pipe(ChunkTypeSchema, v.metadata({ readOnly: true }))),
  data_compressed_chunk_type: v.optional(v.pipe(ChunkTypeSchema, v.metadata({ readOnly: true }))),
  data_cloud_storage_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  guide_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
  ),
  image_quality: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      v.metadata({ readOnly: true }),
    ),
  ),
  data: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  dimension: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  mode: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  media_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  subset: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  organization_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  organization: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.metadata({ deprecated: true, readOnly: true }),
    ),
  ),
  target_storage: v.optional(v.nullable(StorageSchema)),
  source_storage: v.optional(v.nullable(StorageSchema)),
  jobs: JobsSummarySchema,
  labels: LabelsSummarySchema,
  assignee_updated_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  validation_mode: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Describes how the task validation is performed. Configured at task creation'),
    ),
  ),
})

export type TaskRead = v.InferOutput<typeof TaskReadSchema>

export const PaginatedTaskReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(TaskReadSchema),
})

export type PaginatedTaskReadList = v.InferOutput<typeof PaginatedTaskReadListSchema>

export const UserGrowthDataSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    owner: v.pipe(BasicUserSchema, v.metadata({ readOnly: true })),
    github_prompt_shown: v.boolean(),
    github_prompt_support_clicked: v.boolean(),
    github_prompt_enabled: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    promotion_notifications_allowed: v.boolean(),
  }),
)

export type UserGrowthData = v.InferOutput<typeof UserGrowthDataSchema>

export const PaginatedUserGrowthDataListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(UserGrowthDataSchema),
})

export type PaginatedUserGrowthDataList = v.InferOutput<typeof PaginatedUserGrowthDataListSchema>

export const WebhookDeliveryReadSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    webhook_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    event: v.pipe(v.string(), v.metadata({ readOnly: true })),
    status_code: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.metadata({ readOnly: true }),
    ),
    redelivery: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    attempt: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
    request_duration: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.metadata({ readOnly: true }),
    ),
    created_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    updated_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    changed_fields: v.pipe(v.string(), v.metadata({ deprecated: true, readOnly: true })),
    request: v.pipe(v.any(), v.metadata({ readOnly: true })),
    response: v.pipe(v.any(), v.metadata({ readOnly: true })),
  }),
)

export type WebhookDeliveryRead = v.InferOutput<typeof WebhookDeliveryReadSchema>

export const PaginatedWebhookDeliveryReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(WebhookDeliveryReadSchema),
})

export type PaginatedWebhookDeliveryReadList = v.InferOutput<
  typeof PaginatedWebhookDeliveryReadListSchema
>

export const WebhookTypeSchema = v.pipe(
  v.picklist(['organization', 'project', 'server']),
  v.description('* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER'),
)

export type WebhookType = v.InferOutput<typeof WebhookTypeSchema>

export const WebhookContentTypeSchema = v.pipe(
  v.literal('application/json'),
  v.description('* `application/json` - JSON'),
)

export type WebhookContentType = v.InferOutput<typeof WebhookContentTypeSchema>

export const WebhookReadSchema = v.object({
  id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  target_url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  description: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: WebhookTypeSchema,
  content_type: WebhookContentTypeSchema,
  is_active: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  enable_ssl: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  created_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updated_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  owner: v.optional(v.pipe(v.nullable(BasicUserSchema), v.metadata({ readOnly: true }))),
  project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  organization: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
  ),
  events: v.optional(v.pipe(v.array(EventsEnumSchema), v.metadata({ readOnly: true }))),
  last_status: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
  last_delivery_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type WebhookRead = v.InferOutput<typeof WebhookReadSchema>

export const PaginatedWebhookReadListSchema = v.object({
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=4'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.metadata({ examples: ['http://api.example.org/accounts/?page=2'] }),
    ),
  ),
  results: v.array(WebhookReadSchema),
})

export type PaginatedWebhookReadList = v.InferOutput<typeof PaginatedWebhookReadListSchema>

export const PasswordChangeRequestSchema = v.object({
  old_password: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
  new_password1: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256)),
    v.metadata({ writeOnly: true }),
  ),
  new_password2: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256)),
    v.metadata({ writeOnly: true }),
  ),
})

export type PasswordChangeRequest = v.InferOutput<typeof PasswordChangeRequestSchema>

export const PasswordResetConfirmRequestSchema = v.pipe(
  v.object({
    new_password1: v.pipe(
      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256)),
      v.metadata({ writeOnly: true }),
    ),
    new_password2: v.pipe(
      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256)),
      v.metadata({ writeOnly: true }),
    ),
    uid: v.pipe(v.string(), v.minCodePoints(1)),
    token: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  v.description('Serializer for confirming a password reset attempt.'),
)

export type PasswordResetConfirmRequest = v.InferOutput<typeof PasswordResetConfirmRequestSchema>

export const PasswordResetSerializerExRequestSchema = v.pipe(
  v.object({ email: v.pipe(v.string(), v.email(), v.minCodePoints(1)) }),
  v.description('Serializer for requesting a password reset e-mail.'),
)

export type PasswordResetSerializerExRequest = v.InferOutput<
  typeof PasswordResetSerializerExRequestSchema
>

export const PatchedAccessTokenWriteRequestSchema = v.partial(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description("A free-form name for the token. Doesn't have to be unique"),
    ),
    expiry_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
      ),
    ),
    read_only: v.boolean(),
  }),
)

export type PatchedAccessTokenWriteRequest = v.InferOutput<
  typeof PatchedAccessTokenWriteRequestSchema
>

export const PatchedAnnotationGuideWriteRequestSchema = v.partial(
  v.object({
    task_id: v.nullable(v.pipe(v.number(), v.integer())),
    project_id: v.nullable(v.pipe(v.number(), v.integer())),
    markdown: v.string(),
  }),
)

export type PatchedAnnotationGuideWriteRequest = v.InferOutput<
  typeof PatchedAnnotationGuideWriteRequestSchema
>

export const PatchedCloudStorageWriteRequestSchema = v.object({
  provider_type: v.optional(ProviderTypeEnumSchema),
  resource: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(222))),
  display_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63))),
  owner: v.optional(BasicUserRequestSchema),
  credentials_type: v.optional(CredentialsTypeEnumSchema),
  session_token: v.optional(v.pipe(v.string(), v.maxCodePoints(440))),
  account_name: v.optional(v.pipe(v.string(), v.maxCodePoints(24))),
  key: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
  secret_key: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  connection_string: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
  key_file: v.optional(v.file()),
  specific_attributes: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
  description: v.optional(v.string()),
  manifests: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
})

export type PatchedCloudStorageWriteRequest = v.InferOutput<
  typeof PatchedCloudStorageWriteRequestSchema
>

export const PatchedCommentWriteRequestSchema = v.partial(
  v.object({ message: v.pipe(v.string(), v.minCodePoints(1)) }),
)

export type PatchedCommentWriteRequest = v.InferOutput<typeof PatchedCommentWriteRequestSchema>

export const PatchedConsensusSettingsRequestSchema = v.partial(
  v.object({
    iou_threshold: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Pairwise annotation matching IoU threshold'),
    ),
  }),
)

export type PatchedConsensusSettingsRequest = v.InferOutput<
  typeof PatchedConsensusSettingsRequestSchema
>

export const PatchedDataMetaWriteRequestSchema = v.partial(
  v.object({
    deleted_frames: v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
    cloud_storage_id: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type PatchedDataMetaWriteRequest = v.InferOutput<typeof PatchedDataMetaWriteRequestSchema>

export const PatchedIssueWriteRequestSchema = v.partial(
  v.object({
    position: v.array(v.number()),
    assignee: v.nullable(v.pipe(v.number(), v.integer())),
    resolved: v.boolean(),
  }),
)

export type PatchedIssueWriteRequest = v.InferOutput<typeof PatchedIssueWriteRequestSchema>

export const PatchedJobDataMetaWriteRequestSchema = v.partial(
  v.object({ deleted_frames: v.array(v.pipe(v.number(), v.integer(), v.minValue(0))) }),
)

export type PatchedJobDataMetaWriteRequest = v.InferOutput<
  typeof PatchedJobDataMetaWriteRequestSchema
>

export const PatchedJobValidationLayoutWriteRequestSchema = v.partial(
  v.object({
    frame_selection_method: v.pipe(
      FrameSelectionMethodSchema,
      v.description(
        'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
      ),
    ),
    honeypot_real_frames: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
      ),
    ),
  }),
)

export type PatchedJobValidationLayoutWriteRequest = v.InferOutput<
  typeof PatchedJobValidationLayoutWriteRequestSchema
>

export const PatchedJobWriteRequestSchema = v.partial(
  v.object({
    assignee: v.nullable(v.pipe(v.number(), v.integer())),
    stage: JobStageSchema,
    state: OperationStatusSchema,
  }),
)

export type PatchedJobWriteRequest = v.InferOutput<typeof PatchedJobWriteRequestSchema>

export const SublabelRequestSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  color: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
      ),
    ),
  ),
  attributes: v.pipe(
    v.optional(v.array(AttributeRequestSchema), []),
    v.description(
      'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    ),
  ),
  type: v.optional(
    v.pipe(
      LabelTypeSchema,
      v.description(
        'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
      ),
    ),
  ),
  has_parent: v.optional(v.boolean()),
})

export type SublabelRequest = v.InferOutput<typeof SublabelRequestSchema>

export const PatchedLabelRequestSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer())),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
  color: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
      ),
    ),
  ),
  attributes: v.pipe(
    v.optional(v.array(AttributeRequestSchema), []),
    v.description(
      'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    ),
  ),
  deleted: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Delete the label. Only applicable in the PATCH methods of a project or a task.',
      ),
      v.metadata({ writeOnly: true }),
    ),
  ),
  type: v.optional(
    v.pipe(
      LabelTypeSchema,
      v.description(
        'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
      ),
    ),
  ),
  svg: v.optional(v.string()),
  sublabels: v.optional(v.array(SublabelRequestSchema)),
})

export type PatchedLabelRequest = v.InferOutput<typeof PatchedLabelRequestSchema>

export const PatchedLabeledDataRequestSchema = v.object({
  version: v.optional(v.pipe(v.number(), v.integer()), 0),
  tags: v.optional(v.array(LabeledImageRequestSchema), []),
  shapes: v.optional(v.array(LabeledShapeRequestSchema), []),
  tracks: v.optional(v.array(LabeledTrackRequestSchema), []),
  intervals: v.optional(v.array(LabeledIntervalRequestSchema), []),
})

export type PatchedLabeledDataRequest = v.InferOutput<typeof PatchedLabeledDataRequestSchema>

export const PatchedMembershipWriteRequestSchema = v.partial(v.object({ role: RoleEnumSchema }))

export type PatchedMembershipWriteRequest = v.InferOutput<
  typeof PatchedMembershipWriteRequestSchema
>

export const PatchedOrganizationWriteRequestSchema = v.partial(
  v.object({
    slug: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(16)),
    name: v.pipe(v.string(), v.maxCodePoints(64)),
    description: v.string(),
    contact: v.any(),
  }),
)

export type PatchedOrganizationWriteRequest = v.InferOutput<
  typeof PatchedOrganizationWriteRequestSchema
>

export const StorageRequestSchema = v.partial(
  v.object({
    location: LocationEnumSchema,
    cloud_storage_id: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type StorageRequest = v.InferOutput<typeof StorageRequestSchema>

export const PatchedProjectWriteRequestSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
  labels: v.pipe(
    v.optional(v.array(PatchedLabelRequestSchema), []),
    v.metadata({ writeOnly: true }),
  ),
  owner_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
  ),
  assignee_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
  ),
  bug_tracker: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
  target_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
  source_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
  organization_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
  ),
})

export type PatchedProjectWriteRequest = v.InferOutput<typeof PatchedProjectWriteRequestSchema>

export const ThresholdPolicyPointRequestSchema = v.object({
  x: v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description('Finite GT shape area in px², strictly greater than zero.'),
  ),
  y: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
})

export type ThresholdPolicyPointRequest = v.InferOutput<typeof ThresholdPolicyPointRequestSchema>

export const SimilarityThresholdPolicyRequestSchema = v.pipe(
  v.object({
    type: v.optional(
      v.pipe(
        SimilarityThresholdPolicyTypeEnumSchema,
        v.description(
          'Threshold type. Omitted type is accepted as IoU for compatibility; responses always include it.\n\n* `iou` - iou',
        ),
      ),
    ),
    mode: SimilarityThresholdPolicyModeEnumSchema,
    value: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
    input: v.optional(InputEnumSchema),
    extrapolation: v.optional(ExtrapolationEnumSchema),
    points: v.optional(
      v.pipe(
        v.array(ThresholdPolicyPointRequestSchema),
        v.description('Required in linear mode: 2-200 points sorted by unique positive GT area.'),
      ),
    ),
  }),
  v.description(
    'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
  ),
)

export type SimilarityThresholdPolicyRequest = v.InferOutput<
  typeof SimilarityThresholdPolicyRequestSchema
>

export const PatchedQualityRequirementRequestSchema = v.partial(
  v.object({
    settings_id: v.pipe(v.number(), v.integer()),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    sort_order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filter: v.string(),
    enabled: v.boolean(),
    annotation_type: v.nullable(
      v.union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
    ),
    metric: v.pipe(
      v.nullable(v.union([QualityTargetMetricSchema, NullEnumSchema])),
      v.description(
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
      ),
    ),
    required_score: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        'Defines the minimal quality requirements in terms of the selected target metric.',
      ),
    ),
    parent_requirement: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The parent requirement. Child requirements inherit comparison settings from it.',
      ),
    ),
    similarity_metric: v.pipe(
      v.nullable(v.union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])),
      v.description(
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
      ),
    ),
    iou_threshold: v.pipe(
      v.nullable(
        v.union([
          v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          SimilarityThresholdPolicyRequestSchema,
        ]),
      ),
      v.description(
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
      ),
    ),
    oks_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      ),
    ),
    boundary_f_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      ),
    ),
    boundary_f_tolerance: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0))),
      v.description(
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      ),
    ),
    point_size: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      ),
    ),
    point_size_base: v.pipe(
      v.nullable(v.union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])),
      v.description(
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
      ),
    ),
    line_thickness: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      ),
    ),
    match_orientation: v.pipe(
      v.nullable(v.boolean()),
      v.description('Enables or disables polyline orientation comparison'),
    ),
    line_orientation_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      ),
    ),
    match_groups: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      ),
    ),
    group_match_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      ),
    ),
    check_covered_annotations: v.pipe(
      v.nullable(v.boolean()),
      v.description('Check for partially-covered annotations, useful in segmentation tasks\n'),
    ),
    object_visibility_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      ),
    ),
    panoptic_comparison: v.pipe(
      v.nullable(v.boolean()),
      v.description('Use only the visible part of the masks and polygons in comparisons\n'),
    ),
    attribute_comparison: v.pipe(
      v.nullable(AttributeComparisonRequestSchema),
      v.description(
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
      ),
    ),
  }),
)

export type PatchedQualityRequirementRequest = v.InferOutput<
  typeof PatchedQualityRequirementRequestSchema
>

export const QualityRequirementListItemRequestSchema = v.partial(
  v.object({
    settings_id: v.pipe(v.number(), v.integer()),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    sort_order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filter: v.string(),
    enabled: v.boolean(),
    annotation_type: v.nullable(
      v.union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
    ),
    metric: v.pipe(
      v.nullable(v.union([QualityTargetMetricSchema, NullEnumSchema])),
      v.description(
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
      ),
    ),
    required_score: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        'Defines the minimal quality requirements in terms of the selected target metric.',
      ),
    ),
    parent_requirement: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The parent requirement. Child requirements inherit comparison settings from it.',
      ),
    ),
    similarity_metric: v.pipe(
      v.nullable(v.union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])),
      v.description(
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
      ),
    ),
    iou_threshold: v.pipe(
      v.nullable(
        v.union([
          v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          SimilarityThresholdPolicyRequestSchema,
        ]),
      ),
      v.description(
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
      ),
    ),
    oks_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      ),
    ),
    boundary_f_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      ),
    ),
    boundary_f_tolerance: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0))),
      v.description(
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      ),
    ),
    point_size: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      ),
    ),
    point_size_base: v.pipe(
      v.nullable(v.union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])),
      v.description(
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
      ),
    ),
    line_thickness: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      ),
    ),
    match_orientation: v.pipe(
      v.nullable(v.boolean()),
      v.description('Enables or disables polyline orientation comparison'),
    ),
    line_orientation_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      ),
    ),
    match_groups: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      ),
    ),
    group_match_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      ),
    ),
    check_covered_annotations: v.pipe(
      v.nullable(v.boolean()),
      v.description('Check for partially-covered annotations, useful in segmentation tasks\n'),
    ),
    object_visibility_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      ),
    ),
    panoptic_comparison: v.pipe(
      v.nullable(v.boolean()),
      v.description('Use only the visible part of the masks and polygons in comparisons\n'),
    ),
    attribute_comparison: v.pipe(
      v.nullable(AttributeComparisonRequestSchema),
      v.description(
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
      ),
    ),
  }),
)

export type QualityRequirementListItemRequest = v.InferOutput<
  typeof QualityRequirementListItemRequestSchema
>

export const PatchedQualitySettingsRequestSchema = v.partial(
  v.object({
    job_filter: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description(
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
      ),
    ),
    inherit: v.pipe(
      v.boolean(),
      v.description(
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
      ),
    ),
    max_validations_per_job: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description(
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
      ),
    ),
    requirements: v.array(QualityRequirementListItemRequestSchema),
  }),
)

export type PatchedQualitySettingsRequest = v.InferOutput<
  typeof PatchedQualitySettingsRequestSchema
>

export const PatchedTaskValidationLayoutWriteRequestSchema = v.partial(
  v.object({
    disabled_frames: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('The list of frame ids to be excluded from validation\n'),
    ),
    frame_selection_method: v.pipe(
      FrameSelectionMethodSchema,
      v.description(
        'The method to use for frame selection of new real frames for honeypots in the task\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
      ),
    ),
    honeypot_real_frames: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
      ),
    ),
  }),
)

export type PatchedTaskValidationLayoutWriteRequest = v.InferOutput<
  typeof PatchedTaskValidationLayoutWriteRequestSchema
>

export const PatchedTaskWriteRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    project_id: v.nullable(v.pipe(v.number(), v.integer())),
    owner_id: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
    assignee_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.metadata({ writeOnly: true }),
    ),
    bug_tracker: v.pipe(v.string(), v.maxCodePoints(2000)),
    labels: v.array(PatchedLabelRequestSchema),
    subset: v.pipe(v.string(), v.maxCodePoints(64)),
    target_storage: StorageRequestSchema,
    source_storage: StorageRequestSchema,
    organization_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.metadata({ writeOnly: true }),
    ),
  }),
)

export type PatchedTaskWriteRequest = v.InferOutput<typeof PatchedTaskWriteRequestSchema>

export const PatchedUserGrowthDataRequestSchema = v.partial(
  v.object({
    github_prompt_shown: v.boolean(),
    github_prompt_support_clicked: v.boolean(),
    promotion_notifications_allowed: v.boolean(),
  }),
)

export type PatchedUserGrowthDataRequest = v.InferOutput<typeof PatchedUserGrowthDataRequestSchema>

export const PatchedUserRequestSchema = v.partial(
  v.object({
    username: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
      v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
    ),
    first_name: v.pipe(v.string(), v.maxCodePoints(150)),
    last_name: v.pipe(v.string(), v.maxCodePoints(150)),
    email: v.pipe(v.string(), v.email(), v.maxCodePoints(254)),
    groups: v.array(v.pipe(v.string(), v.minCodePoints(1))),
    is_staff: v.pipe(
      v.boolean(),
      v.description('Designates whether the user can log into this admin site.'),
    ),
    is_superuser: v.pipe(
      v.boolean(),
      v.description(
        'Designates that this user has all permissions without explicitly assigning them.',
      ),
    ),
    is_active: v.pipe(
      v.boolean(),
      v.description(
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      ),
    ),
    cvat_usage_reason: v.pipe(
      v.union([CvatUsageReasonEnumSchema, BlankEnumSchema]),
      v.description(
        'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
      ),
    ),
    primary_role: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('A predefined role code or custom role text.'),
    ),
    planned_activities: v.pipe(
      v.pipe(v.array(PlannedActivitiesEnumSchema), v.maxLength(6)),
      v.description('Predefined activity codes selected by the user.'),
    ),
    data_types: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))), v.maxLength(6)),
      v.description('Predefined data type codes and optionally one custom value.'),
    ),
    discovery_source: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('A predefined discovery source code or custom text.'),
    ),
  }),
)

export type PatchedUserRequest = v.InferOutput<typeof PatchedUserRequestSchema>

export const PatchedWebhookWriteRequestSchema = v.partial(
  v.object({
    target_url: v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(8192)),
    description: v.pipe(v.string(), v.maxCodePoints(128)),
    content_type: WebhookContentTypeSchema,
    secret: v.pipe(v.string(), v.maxCodePoints(64)),
    is_active: v.boolean(),
    enable_ssl: v.boolean(),
    events: v.pipe(v.array(EventsEnumSchema), v.metadata({ writeOnly: true })),
  }),
)

export type PatchedWebhookWriteRequest = v.InferOutput<typeof PatchedWebhookWriteRequestSchema>

export const PluginsSchema = v.object({ ANALYTICS: v.boolean(), MODELS: v.boolean() })

export type Plugins = v.InferOutput<typeof PluginsSchema>

export const ProjectFileRequestSchema = v.object({ project_file: v.file() })

export type ProjectFileRequest = v.InferOutput<typeof ProjectFileRequestSchema>

export const ProjectWriteRequestSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  labels: v.pipe(
    v.optional(v.array(PatchedLabelRequestSchema), []),
    v.metadata({ writeOnly: true }),
  ),
  owner_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
  ),
  assignee_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
  ),
  bug_tracker: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
  target_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
  source_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
})

export type ProjectWriteRequest = v.InferOutput<typeof ProjectWriteRequestSchema>

export const QualityReportConfusionMatrixAxesSchema = v.object({
  cols: v.string(),
  rows: v.string(),
})

export type QualityReportConfusionMatrixAxes = v.InferOutput<
  typeof QualityReportConfusionMatrixAxesSchema
>

export const QualityReportTargetMetricSummaryMetricEnumSchema = v.pipe(
  v.picklist(['accuracy', 'precision', 'recall', 'jaccard_index', 'dice']),
  v.description(
    '* `accuracy` - accuracy\n* `precision` - precision\n* `recall` - recall\n* `jaccard_index` - jaccard_index\n* `dice` - dice',
  ),
)

export type QualityReportTargetMetricSummaryMetricEnum = v.InferOutput<
  typeof QualityReportTargetMetricSummaryMetricEnumSchema
>

export const QualityReportTargetMetricValuesSchema = v.object({
  micro: v.nullable(v.number()),
  mean: v.nullable(v.number()),
  label: v.nullable(v.number()),
})

export type QualityReportTargetMetricValues = v.InferOutput<
  typeof QualityReportTargetMetricValuesSchema
>

export const QualityReportTargetMetricSummarySchema = v.object({
  metric: QualityReportTargetMetricSummaryMetricEnumSchema,
  aggregation: AggregationEnumSchema,
  values: QualityReportTargetMetricValuesSchema,
  worst_labels: v.array(v.string()),
})

export type QualityReportTargetMetricSummary = v.InferOutput<
  typeof QualityReportTargetMetricSummarySchema
>

export const QualityReportConfusionMatrixSchema = v.object({
  labels: v.array(v.string()),
  rows: v.array(v.array(v.pipe(v.number(), v.integer()))),
  axes: QualityReportConfusionMatrixAxesSchema,
  precision: v.nullable(v.array(v.number())),
  recall: v.nullable(v.array(v.number())),
  accuracy: v.nullable(v.array(v.number())),
  jaccard_index: v.nullable(v.array(v.number())),
  dice: v.nullable(v.array(v.number())),
  target_metric_summary: QualityReportTargetMetricSummarySchema,
})

export type QualityReportConfusionMatrix = v.InferOutput<typeof QualityReportConfusionMatrixSchema>

export const QualityReportCreateRequestSchema = v.partial(
  v.object({
    task_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ writeOnly: true })),
    project_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ writeOnly: true })),
  }),
)

export type QualityReportCreateRequest = v.InferOutput<typeof QualityReportCreateRequestSchema>

export const QualityRequirementSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    settings_id: v.pipe(v.number(), v.integer()),
    task_id: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
    project_id: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
    name: v.pipe(v.string(), v.maxCodePoints(250)),
    is_base: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    sort_order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filter: v.string(),
    enabled: v.boolean(),
    annotation_type: v.nullable(
      v.union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
    ),
    metric: v.pipe(
      v.nullable(v.union([QualityTargetMetricSchema, NullEnumSchema])),
      v.description(
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
      ),
    ),
    required_score: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        'Defines the minimal quality requirements in terms of the selected target metric.',
      ),
    ),
    parent_requirement: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The parent requirement. Child requirements inherit comparison settings from it.',
      ),
    ),
    effective: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    similarity_metric: v.pipe(
      v.nullable(v.union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])),
      v.description(
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
      ),
    ),
    iou_threshold: v.pipe(
      v.nullable(
        v.union([
          v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          SimilarityThresholdPolicySchema,
        ]),
      ),
      v.description(
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
      ),
    ),
    oks_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      ),
    ),
    boundary_f_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      ),
    ),
    boundary_f_tolerance: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0))),
      v.description(
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      ),
    ),
    point_size: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      ),
    ),
    point_size_base: v.pipe(
      v.nullable(v.union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])),
      v.description(
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
      ),
    ),
    line_thickness: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      ),
    ),
    match_orientation: v.pipe(
      v.nullable(v.boolean()),
      v.description('Enables or disables polyline orientation comparison'),
    ),
    line_orientation_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      ),
    ),
    match_groups: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      ),
    ),
    group_match_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      ),
    ),
    check_covered_annotations: v.pipe(
      v.nullable(v.boolean()),
      v.description('Check for partially-covered annotations, useful in segmentation tasks\n'),
    ),
    object_visibility_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      ),
    ),
    panoptic_comparison: v.pipe(
      v.nullable(v.boolean()),
      v.description('Use only the visible part of the masks and polygons in comparisons\n'),
    ),
    attribute_comparison: v.pipe(
      v.nullable(AttributeComparisonSchema),
      v.description(
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
      ),
    ),
    created_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    updated_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type QualityRequirement = v.InferOutput<typeof QualityRequirementSchema>

type QualityRequirementBulkCreateNodeRequestType = {
  name: string
  sort_order?: number | undefined
  filter?: string | undefined
  enabled?: boolean | undefined
  annotation_type?:
    | (
        | v.InferOutput<typeof AnnotationTypeEnumSchema>
        | v.InferOutput<typeof BlankEnumSchema>
        | v.InferOutput<typeof NullEnumSchema>
      )
    | undefined
  metric?:
    | (v.InferOutput<typeof QualityTargetMetricSchema> | v.InferOutput<typeof NullEnumSchema>)
    | undefined
  required_score?: (number | null) | undefined
  parent_requirement?: (number | null) | undefined
  similarity_metric?:
    | (
        | v.InferOutput<typeof SimilarityMetricEnumSchema>
        | v.InferOutput<typeof BlankEnumSchema>
        | v.InferOutput<typeof NullEnumSchema>
      )
    | undefined
  iou_threshold?:
    | (number | v.InferOutput<typeof SimilarityThresholdPolicyRequestSchema>)
    | undefined
  oks_threshold?: (number | null) | undefined
  boundary_f_threshold?: (number | null) | undefined
  boundary_f_tolerance?: (number | null) | undefined
  point_size?: (number | null) | undefined
  point_size_base?:
    | (
        | v.InferOutput<typeof QualityPointSizeBaseSchema>
        | v.InferOutput<typeof BlankEnumSchema>
        | v.InferOutput<typeof NullEnumSchema>
      )
    | undefined
  line_thickness?: (number | null) | undefined
  match_orientation?: (boolean | null) | undefined
  line_orientation_threshold?: (number | null) | undefined
  match_groups?: (boolean | null) | undefined
  group_match_threshold?: (number | null) | undefined
  check_covered_annotations?: (boolean | null) | undefined
  object_visibility_threshold?: (number | null) | undefined
  panoptic_comparison?: (boolean | null) | undefined
  attribute_comparison?: v.InferOutput<typeof AttributeComparisonRequestSchema> | undefined
  children?: QualityRequirementBulkCreateNodeRequestType[] | undefined
}

export const QualityRequirementBulkCreateNodeRequestSchema: v.GenericSchema<QualityRequirementBulkCreateNodeRequestType> =
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    sort_order: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    filter: v.optional(v.string()),
    enabled: v.optional(v.boolean()),
    annotation_type: v.optional(
      v.nullable(v.union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])),
    ),
    metric: v.optional(
      v.pipe(
        v.nullable(v.union([QualityTargetMetricSchema, NullEnumSchema])),
        v.description(
          'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
        ),
      ),
    ),
    required_score: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
        v.description(
          'Defines the minimal quality requirements in terms of the selected target metric.',
        ),
      ),
    ),
    parent_requirement: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Required for root requirements and forbidden for nested requirements. Must identify an existing requirement from the selected quality settings.',
        ),
      ),
    ),
    similarity_metric: v.optional(
      v.pipe(
        v.nullable(v.union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])),
        v.description(
          "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
        ),
      ),
    ),
    iou_threshold: v.optional(
      v.pipe(
        v.nullable(
          v.union([
            v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
            SimilarityThresholdPolicyRequestSchema,
          ]),
        ),
        v.description(
          "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
        ),
      ),
    ),
    oks_threshold: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
        v.description(
          "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
        ),
      ),
    ),
    boundary_f_threshold: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
        v.description(
          "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
        ),
      ),
    ),
    boundary_f_tolerance: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0))),
        v.description(
          "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
        ),
      ),
    ),
    point_size: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
        v.description(
          'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
        ),
      ),
    ),
    point_size_base: v.optional(
      v.pipe(
        v.nullable(v.union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])),
        v.description(
          'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
        ),
      ),
    ),
    line_thickness: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
        v.description(
          "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
        ),
      ),
    ),
    match_orientation: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Enables or disables polyline orientation comparison'),
      ),
    ),
    line_orientation_threshold: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
        v.description(
          "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
        ),
      ),
    ),
    match_groups: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
        ),
      ),
    ),
    group_match_threshold: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
        v.description(
          "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
        ),
      ),
    ),
    check_covered_annotations: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Check for partially-covered annotations, useful in segmentation tasks\n'),
      ),
    ),
    object_visibility_threshold: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
        v.description(
          "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
        ),
      ),
    ),
    panoptic_comparison: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Use only the visible part of the masks and polygons in comparisons\n'),
      ),
    ),
    attribute_comparison: v.optional(
      v.pipe(
        v.nullable(AttributeComparisonRequestSchema),
        v.description(
          'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
        ),
      ),
    ),
    children: v.optional(
      v.pipe(
        v.array(v.lazy(() => QualityRequirementBulkCreateNodeRequestSchema)),
        v.description(
          'Nested requirements to create. Their parent is determined by their position in the hierarchy.',
        ),
      ),
    ),
  })

export type QualityRequirementBulkCreateNodeRequest = v.InferOutput<
  typeof QualityRequirementBulkCreateNodeRequestSchema
>

export const QualityRequirementBulkCreateRequestSchema = v.object({
  settings_id: v.pipe(v.number(), v.integer()),
  requirements: v.array(QualityRequirementBulkCreateNodeRequestSchema),
})

export type QualityRequirementBulkCreateRequest = v.InferOutput<
  typeof QualityRequirementBulkCreateRequestSchema
>

export const QualityRequirementRequestSchema = v.partial(
  v.object({
    settings_id: v.pipe(v.number(), v.integer()),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    sort_order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filter: v.string(),
    enabled: v.boolean(),
    annotation_type: v.nullable(
      v.union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
    ),
    metric: v.pipe(
      v.nullable(v.union([QualityTargetMetricSchema, NullEnumSchema])),
      v.description(
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
      ),
    ),
    required_score: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        'Defines the minimal quality requirements in terms of the selected target metric.',
      ),
    ),
    parent_requirement: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The parent requirement. Child requirements inherit comparison settings from it.',
      ),
    ),
    similarity_metric: v.pipe(
      v.nullable(v.union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])),
      v.description(
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
      ),
    ),
    iou_threshold: v.pipe(
      v.nullable(
        v.union([
          v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          SimilarityThresholdPolicyRequestSchema,
        ]),
      ),
      v.description(
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
      ),
    ),
    oks_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      ),
    ),
    boundary_f_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      ),
    ),
    boundary_f_tolerance: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0))),
      v.description(
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      ),
    ),
    point_size: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      ),
    ),
    point_size_base: v.pipe(
      v.nullable(v.union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])),
      v.description(
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
      ),
    ),
    line_thickness: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      ),
    ),
    match_orientation: v.pipe(
      v.nullable(v.boolean()),
      v.description('Enables or disables polyline orientation comparison'),
    ),
    line_orientation_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      ),
    ),
    match_groups: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      ),
    ),
    group_match_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      ),
    ),
    check_covered_annotations: v.pipe(
      v.nullable(v.boolean()),
      v.description('Check for partially-covered annotations, useful in segmentation tasks\n'),
    ),
    object_visibility_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      v.description(
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      ),
    ),
    panoptic_comparison: v.pipe(
      v.nullable(v.boolean()),
      v.description('Use only the visible part of the masks and polygons in comparisons\n'),
    ),
    attribute_comparison: v.pipe(
      v.nullable(AttributeComparisonRequestSchema),
      v.description(
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
      ),
    ),
  }),
)

export type QualityRequirementRequest = v.InferOutput<typeof QualityRequirementRequestSchema>

export const QualitySettingsRequestSchema = v.partial(
  v.object({
    job_filter: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description(
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
      ),
    ),
    inherit: v.pipe(
      v.boolean(),
      v.description(
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
      ),
    ),
    max_validations_per_job: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description(
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
      ),
    ),
    requirements: v.array(QualityRequirementListItemRequestSchema),
  }),
)

export type QualitySettingsRequest = v.InferOutput<typeof QualitySettingsRequestSchema>

export const RegisterSerializerExSchema = v.object({
  username: v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(150)),
  email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
  first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
  last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
  email_verification_required: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  key: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true }))),
})

export type RegisterSerializerEx = v.InferOutput<typeof RegisterSerializerExSchema>

export const RegisterSerializerExRequestSchema = v.object({
  username: v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(150)),
  email: v.optional(v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(254))),
  password1: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256)),
    v.metadata({ writeOnly: true }),
  ),
  password2: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256)),
    v.metadata({ writeOnly: true }),
  ),
  first_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150))),
  last_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150))),
})

export type RegisterSerializerExRequest = v.InferOutput<typeof RegisterSerializerExRequestSchema>

export const RestAuthDetailSchema = v.partial(
  v.object({ detail: v.pipe(v.string(), v.metadata({ readOnly: true })) }),
)

export type RestAuthDetail = v.InferOutput<typeof RestAuthDetailSchema>

export const RqStatusStateEnumSchema = v.pipe(
  v.picklist(['Queued', 'Started', 'Finished', 'Failed']),
  v.description(
    '* `Queued` - Queued\n* `Started` - Started\n* `Finished` - Finished\n* `Failed` - Failed',
  ),
)

export type RqStatusStateEnum = v.InferOutput<typeof RqStatusStateEnumSchema>

export const RqStatusSchema = v.object({
  state: RqStatusStateEnumSchema,
  message: v.optional(v.string(), ''),
  progress: v.optional(v.pipe(v.number(), v.maxValue(100)), 0),
})

export type RqStatus = v.InferOutput<typeof RqStatusSchema>

export const TaskFileRequestSchema = v.object({ task_file: v.file() })

export type TaskFileRequest = v.InferOutput<typeof TaskFileRequestSchema>

export const TaskValidationLayoutReadSchema = v.partial(
  v.object({
    mode: v.pipe(
      v.nullable(v.union([ValidationModeSchema, NullEnumSchema])),
      v.metadata({ readOnly: true }),
    ),
    frames_per_job_count: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.metadata({ readOnly: true }),
    ),
    validation_frames: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('The list of frame ids to be used for validation\n'),
    ),
    disabled_frames: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('The list of frame ids excluded from validation\n'),
    ),
    honeypot_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
    honeypot_frames: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('The list of frame ids for all honeypots in the task\n'),
    ),
    honeypot_real_frames: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('The list of real (validation) frame ids for all honeypots in the task\n'),
    ),
  }),
)

export type TaskValidationLayoutRead = v.InferOutput<typeof TaskValidationLayoutReadSchema>

export const TaskWriteRequestSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  owner_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
  ),
  assignee_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
  ),
  bug_tracker: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
  overlap: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  ),
  segment_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
  labels: v.optional(v.array(PatchedLabelRequestSchema)),
  subset: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  target_storage: v.optional(StorageRequestSchema),
  source_storage: v.optional(StorageRequestSchema),
  initial_replicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description(
        'The number of replica jobs for each annotation job. Configured at task creation',
      ),
    ),
  ),
  consensus_replicas: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
      ),
      v.metadata({ deprecated: true, writeOnly: true }),
    ),
  ),
})

export type TaskWriteRequest = v.InferOutput<typeof TaskWriteRequestSchema>

export const TokenSchema = v.pipe(
  v.object({ key: v.pipe(v.string(), v.maxCodePoints(40)) }),
  v.description('Serializer for Token model.'),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const WebhookWriteRequestSchema = v.object({
  target_url: v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(8192)),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
  type: WebhookTypeSchema,
  content_type: v.optional(WebhookContentTypeSchema),
  secret: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
  is_active: v.optional(v.boolean()),
  enable_ssl: v.optional(v.boolean()),
  project_id: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
  ),
  events: v.pipe(v.array(EventsEnumSchema), v.metadata({ writeOnly: true })),
})

export type WebhookWriteRequest = v.InferOutput<typeof WebhookWriteRequestSchema>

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
  form: v.object({
    guide_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    file: v.pipe(v.file(), v.metadata({ writeOnly: true })),
  }),
  response: AssetReadSchema,
})

export const getApiAssetsUuidHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteApiAssetsUuidHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiAuthAccessTokensHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      name: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      read_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      search: v.string(),
      sort: v.string(),
    }),
  ),
  response: PaginatedAccessTokenReadListSchema,
})

export const postApiAuthAccessTokensHandler = defineHandler({
  json: AccessTokenWriteRequestSchema,
  response: AccessTokenReadSchema,
})

export const getApiAuthAccessTokensIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AccessTokenReadSchema,
})

export const deleteApiAuthAccessTokensIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiAuthAccessTokensIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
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
  query: v.partial(
    v.object({
      credentials_type: v.picklist([
        'KEY_SECRET_KEY_PAIR',
        'ACCOUNT_NAME_TOKEN_PAIR',
        'KEY_FILE_PATH',
        'ANONYMOUS_ACCESS',
        'CONNECTION_STRING',
      ]),
      filter: v.string(),
      name: v.string(),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      owner: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      provider_type: v.picklist(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE']),
      resource: v.string(),
      search: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedCloudStorageReadListSchema,
})

export const postApiCloudstoragesHandler = defineHandler({
  query: v.partial(
    v.object({
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  form: v.object({
    provider_type: ProviderTypeEnumSchema,
    resource: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(222)),
    display_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
    owner: v.optional(BasicUserRequestSchema),
    credentials_type: CredentialsTypeEnumSchema,
    session_token: v.optional(v.pipe(v.string(), v.maxCodePoints(440))),
    account_name: v.optional(v.pipe(v.string(), v.maxCodePoints(24))),
    key: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
    secret_key: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
    connection_string: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
    key_file: v.optional(v.file()),
    specific_attributes: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
    description: v.optional(v.string()),
    manifests: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      ),
      [],
    ),
  }),
  json: CloudStorageWriteRequestSchema,
  response: CloudStorageReadSchema,
})

export const getApiCloudstoragesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CloudStorageReadSchema,
})

export const deleteApiCloudstoragesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiCloudstoragesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  form: v.object({
    provider_type: v.optional(ProviderTypeEnumSchema),
    resource: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(222))),
    display_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63))),
    owner: v.optional(BasicUserRequestSchema),
    credentials_type: v.optional(CredentialsTypeEnumSchema),
    session_token: v.optional(v.pipe(v.string(), v.maxCodePoints(440))),
    account_name: v.optional(v.pipe(v.string(), v.maxCodePoints(24))),
    key: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
    secret_key: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
    connection_string: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
    key_file: v.optional(v.file()),
    specific_attributes: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
    description: v.optional(v.string()),
    manifests: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      ),
      [],
    ),
  }),
  json: PatchedCloudStorageWriteRequestSchema,
  response: CloudStorageReadSchema,
})

export const getApiCloudstoragesIdActionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.string(),
})

export const getApiCloudstoragesIdContentV2Handler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      manifest_path: v.string(),
      next_token: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      prefix: v.string(),
    }),
  ),
  response: CloudStorageContentSchema,
})

export const getApiCloudstoragesIdPreviewHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getApiCloudstoragesIdStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.picklist(['AVAILABLE', 'NOT_FOUND', 'FORBIDDEN']),
})

export const getApiCommentsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      frame_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      issue_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      job_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      owner: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedCommentReadListSchema,
})

export const postApiCommentsHandler = defineHandler({
  query: v.partial(
    v.object({
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  json: CommentWriteRequestSchema,
  response: CommentReadSchema,
})

export const getApiCommentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CommentReadSchema,
})

export const deleteApiCommentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiCommentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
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
  query: v.partial(
    v.object({
      filter: v.string(),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
      task_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedConsensusSettingsListSchema,
})

export const getApiConsensusSettingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConsensusSettingsSchema,
})

export const patchApiConsensusSettingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedConsensusSettingsRequestSchema,
  response: ConsensusSettingsSchema,
})

export const getApiEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      action: v.literal('download'),
      filename: v.string(),
      from: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      job_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      query_id: v.string(),
      task_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      to: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const postApiEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  json: ClientEventsRequestSchema,
  response: ClientEventsSchema,
})

export const postApiEventsExportHandler = defineHandler({
  query: v.partial(
    v.object({
      cloud_storage_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filename: v.string(),
      from: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      job_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      location: v.picklist(['cloud_storage', 'local']),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      task_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      to: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: RqIdSchema,
})

export const getApiGrowthHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
    }),
  ),
  response: PaginatedUserGrowthDataListSchema,
})

export const getApiGrowthIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: UserGrowthDataSchema,
})

export const patchApiGrowthIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: PatchedUserGrowthDataRequestSchema,
  response: UserGrowthDataSchema,
})

export const postApiGuidesHandler = defineHandler({
  json: AnnotationGuideWriteRequestSchema,
  response: AnnotationGuideReadSchema,
})

export const getApiGuidesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AnnotationGuideReadSchema,
})

export const deleteApiGuidesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiGuidesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedAnnotationGuideWriteRequestSchema,
  response: AnnotationGuideReadSchema,
})

export const getApiInvitationsHandler = defineHandler({
  query: v.partial(
    v.object({
      accepted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filter: v.string(),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      owner: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      sort: v.string(),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedInvitationReadListSchema,
})

export const postApiInvitationsHandler = defineHandler({
  query: v.partial(
    v.object({
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  json: InvitationWriteRequestSchema,
  response: InvitationReadSchema,
})

export const getApiInvitationsKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: InvitationReadSchema,
})

export const deleteApiInvitationsKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
})

export const postApiInvitationsKeyAcceptHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: AcceptInvitationReadSchema,
})

export const postApiInvitationsKeyDeclineHandler = defineHandler({
  param: v.object({ key: v.string() }),
})

export const postApiInvitationsKeyResendHandler = defineHandler({
  param: v.object({ key: v.string() }),
})

export const getApiIssuesHandler = defineHandler({
  query: v.partial(
    v.object({
      assignee: v.string(),
      filter: v.string(),
      frame_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      job_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      owner: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      resolved: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      search: v.string(),
      sort: v.string(),
      task_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedIssueReadListSchema,
})

export const postApiIssuesHandler = defineHandler({
  query: v.partial(
    v.object({
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  json: IssueWriteRequestSchema,
  response: IssueReadSchema,
})

export const getApiIssuesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: IssueReadSchema,
})

export const deleteApiIssuesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiIssuesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedIssueWriteRequestSchema,
  response: IssueReadSchema,
})

export const getApiJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      assignee: v.string(),
      dimension: v.picklist(['1d', '2d', '3d']),
      filter: v.string(),
      media_type: v.picklist(['image', 'point_cloud', 'audio']),
      mode: v.picklist(['annotation', 'interpolation']),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_job_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_name: v.string(),
      search: v.string(),
      sort: v.string(),
      stage: v.picklist(['annotation', 'validation', 'acceptance']),
      state: v.picklist(['new', 'in progress', 'completed', 'rejected']),
      task_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      task_name: v.string(),
      type: v.picklist(['annotation', 'ground_truth', 'replica']),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedJobReadListSchema,
})

export const postApiJobsHandler = defineHandler({
  json: JobWriteRequestSchema,
  response: JobReadSchema,
})

export const getApiJobsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: JobReadSchema,
})

export const deleteApiJobsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiJobsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedJobWriteRequestSchema,
  response: JobReadSchema,
})

export const getApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      action: v.string(),
      cloud_storage_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filename: v.string(),
      format: v.string(),
      location: v.picklist(['cloud_storage', 'local']),
    }),
  ),
  response: LabeledDataSchema,
})

export const putApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  form: v.object({
    version: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
          }),
        ),
      ),
      [],
    ),
    shapes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            type: ShapeTypeSchema,
            occluded: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            outside: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            z_order: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            rotation: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(360),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            points: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                ),
              ),
            ),
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            score: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            elements: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    type: ShapeTypeSchema,
                    occluded: v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    outside: v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    z_order: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    rotation: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(0),
                          v.maxValue(360),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    points: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                    ),
                    id: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                    ),
                    label_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    group: v.pipe(
                      v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 0 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(0),
                            ),
                          ),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                    frame: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    attributes: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            spec_id: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            value: v.pipe(v.string(), v.maxCodePoints(4096)),
                          }),
                        ),
                      ),
                      [],
                    ),
                    score: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(0),
                          v.maxValue(1),
                        ),
                        '1',
                      ),
                      v.metadata({ default: 1 }),
                    ),
                  }),
                ),
              ),
            ),
          }),
        ),
      ),
      [],
    ),
    tracks: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            shapes: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  type: ShapeTypeSchema,
                  occluded: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  outside: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  z_order: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      '0',
                    ),
                    v.metadata({ default: 0 }),
                  ),
                  rotation: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(0),
                        v.maxValue(360),
                      ),
                      '0',
                    ),
                    v.metadata({ default: 0 }),
                  ),
                  points: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                  ),
                  attributes: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.object({
                          spec_id: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          value: v.pipe(v.string(), v.maxCodePoints(4096)),
                        }),
                      ),
                    ),
                    [],
                  ),
                  id: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                  ),
                  frame: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                }),
              ),
            ),
            elements: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    id: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                    ),
                    label_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    group: v.pipe(
                      v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 0 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(0),
                            ),
                          ),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                    frame: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    attributes: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            spec_id: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            value: v.pipe(v.string(), v.maxCodePoints(4096)),
                          }),
                        ),
                      ),
                      [],
                    ),
                    shapes: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.object({
                          type: ShapeTypeSchema,
                          occluded: v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            'false',
                          ),
                          outside: v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            'false',
                          ),
                          z_order: v.pipe(
                            v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              '0',
                            ),
                            v.metadata({ default: 0 }),
                          ),
                          rotation: v.pipe(
                            v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(0),
                                v.maxValue(360),
                              ),
                              '0',
                            ),
                            v.metadata({ default: 0 }),
                          ),
                          points: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                              ),
                            ),
                          ),
                          attributes: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.object({
                                  spec_id: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  value: v.pipe(v.string(), v.maxCodePoints(4096)),
                                }),
                              ),
                            ),
                            [],
                          ),
                          id: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                          ),
                          frame: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ),
          }),
        ),
      ),
      [],
    ),
    intervals: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            score: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            start: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.description('Must be within the task frame bounds.'),
            ),
            stop: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                ),
              ),
              v.description('Exclusive interval end. May be one greater than the task stop frame.'),
            ),
          }),
        ),
      ),
      [],
    ),
  }),
  json: LabeledDataRequestSchema,
})

export const postApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    cloud_storage_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filename: v.optional(v.string()),
    format: v.optional(v.string()),
    import_mode: v.optional(v.picklist(['append', 'replace']), 'replace'),
    location: v.optional(v.picklist(['cloud_storage', 'local'])),
    use_default_location: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  form: AnnotationFileRequestSchema,
  json: AnnotationFileRequestSchema,
  response: RqIdSchema,
})

export const deleteApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ action: v.picklist(['create', 'delete', 'update']) }),
  form: v.object({
    version: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
          }),
        ),
      ),
      [],
    ),
    shapes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            type: ShapeTypeSchema,
            occluded: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            outside: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            z_order: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            rotation: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(360),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            points: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                ),
              ),
            ),
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            score: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            elements: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    type: ShapeTypeSchema,
                    occluded: v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    outside: v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    z_order: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    rotation: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(0),
                          v.maxValue(360),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    points: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                    ),
                    id: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                    ),
                    label_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    group: v.pipe(
                      v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 0 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(0),
                            ),
                          ),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                    frame: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    attributes: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            spec_id: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            value: v.pipe(v.string(), v.maxCodePoints(4096)),
                          }),
                        ),
                      ),
                      [],
                    ),
                    score: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(0),
                          v.maxValue(1),
                        ),
                        '1',
                      ),
                      v.metadata({ default: 1 }),
                    ),
                  }),
                ),
              ),
            ),
          }),
        ),
      ),
      [],
    ),
    tracks: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            shapes: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  type: ShapeTypeSchema,
                  occluded: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  outside: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  z_order: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      '0',
                    ),
                    v.metadata({ default: 0 }),
                  ),
                  rotation: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(0),
                        v.maxValue(360),
                      ),
                      '0',
                    ),
                    v.metadata({ default: 0 }),
                  ),
                  points: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                  ),
                  attributes: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.object({
                          spec_id: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          value: v.pipe(v.string(), v.maxCodePoints(4096)),
                        }),
                      ),
                    ),
                    [],
                  ),
                  id: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                  ),
                  frame: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                }),
              ),
            ),
            elements: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    id: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                    ),
                    label_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    group: v.pipe(
                      v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 0 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(0),
                            ),
                          ),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                    frame: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    attributes: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            spec_id: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            value: v.pipe(v.string(), v.maxCodePoints(4096)),
                          }),
                        ),
                      ),
                      [],
                    ),
                    shapes: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.object({
                          type: ShapeTypeSchema,
                          occluded: v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            'false',
                          ),
                          outside: v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            'false',
                          ),
                          z_order: v.pipe(
                            v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              '0',
                            ),
                            v.metadata({ default: 0 }),
                          ),
                          rotation: v.pipe(
                            v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(0),
                                v.maxValue(360),
                              ),
                              '0',
                            ),
                            v.metadata({ default: 0 }),
                          ),
                          points: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                              ),
                            ),
                          ),
                          attributes: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.object({
                                  spec_id: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  value: v.pipe(v.string(), v.maxCodePoints(4096)),
                                }),
                              ),
                            ),
                            [],
                          ),
                          id: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                          ),
                          frame: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ),
          }),
        ),
      ),
      [],
    ),
    intervals: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            score: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            start: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.description('Must be within the task frame bounds.'),
            ),
            stop: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                ),
              ),
              v.description('Exclusive interval end. May be one greater than the task stop frame.'),
            ),
          }),
        ),
      ),
      [],
    ),
  }),
  json: PatchedLabeledDataRequestSchema,
})

export const getApiJobsIdDataHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    index: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    number: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    quality: v.optional(v.picklist(['compressed', 'original'])),
    type: v.picklist(['chunk', 'context_image', 'frame']),
  }),
  response: v.file(),
})

export const getApiJobsIdDataMetaHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DataMetaReadSchema,
})

export const patchApiJobsIdDataMetaHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedJobDataMetaWriteRequestSchema,
  response: DataMetaReadSchema,
})

export const postApiJobsIdDatasetExportHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    cloud_storage_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filename: v.optional(v.string()),
    format: v.string(),
    location: v.optional(v.picklist(['cloud_storage', 'local'])),
    save_images: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: RqIdSchema,
})

export const getApiJobsIdPreviewHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ prefer: v.string() })),
})

export const getApiJobsIdValidationLayoutHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: JobValidationLayoutReadSchema,
})

export const patchApiJobsIdValidationLayoutHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedJobValidationLayoutWriteRequestSchema,
  response: JobValidationLayoutReadSchema,
})

export const getApiLabelsHandler = defineHandler({
  query: v.partial(
    v.object({
      color: v.string(),
      filter: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent: v.string(),
      parent_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      sort: v.string(),
      task_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.picklist([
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
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedLabelListSchema,
})

export const getApiLabelsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: LabelSchema,
})

export const deleteApiLabelsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiLabelsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedLabelRequestSchema,
  response: LabelSchema,
})

export const getApiLambdaFunctionsHandler = defineHandler({})

export const getApiLambdaFunctionsFuncIdHandler = defineHandler({
  param: v.object({ func_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)) }),
  response: v.object({}),
})

export const postApiLambdaFunctionsFuncIdHandler = defineHandler({
  param: v.object({ func_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)) }),
  json: OnlineFunctionCallRequestSchema,
})

export const getApiLambdaRequestsHandler = defineHandler({ response: v.array(FunctionCallSchema) })

export const postApiLambdaRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  json: FunctionCallRequestSchema,
  response: FunctionCallSchema,
})

export const getApiLambdaRequestsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: FunctionCallSchema,
})

export const deleteApiLambdaRequestsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getApiMembershipsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      role: v.picklist(['worker', 'supervisor', 'maintainer', 'owner']),
      search: v.string(),
      sort: v.string(),
      user: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedMembershipReadListSchema,
})

export const getApiMembershipsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: MembershipReadSchema,
})

export const deleteApiMembershipsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiMembershipsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedMembershipWriteRequestSchema,
  response: MembershipReadSchema,
})

export const getApiOrganizationsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      name: v.string(),
      owner: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      slug: v.string(),
      sort: v.string(),
    }),
  ),
  response: PaginatedOrganizationReadListSchema,
})

export const postApiOrganizationsHandler = defineHandler({
  json: OrganizationWriteRequestSchema,
  response: OrganizationReadSchema,
})

export const getApiOrganizationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: OrganizationReadSchema,
})

export const deleteApiOrganizationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiOrganizationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedOrganizationWriteRequestSchema,
  response: OrganizationReadSchema,
})

export const getApiProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      assignee: v.string(),
      filter: v.string(),
      name: v.string(),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      owner: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      sort: v.string(),
      status: v.picklist(['annotation', 'validation', 'completed']),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedProjectReadListSchema,
})

export const postApiProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  json: ProjectWriteRequestSchema,
  response: ProjectReadSchema,
})

export const getApiProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ProjectReadSchema,
})

export const deleteApiProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedProjectWriteRequestSchema,
  response: ProjectReadSchema,
})

export const postApiProjectsIdBackupExportHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    cloud_storage_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filename: v.optional(v.string()),
    lightweight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    location: v.optional(v.picklist(['cloud_storage', 'local'])),
  }),
  response: RqIdSchema,
})

export const postApiProjectsIdDatasetIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      cloud_storage_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filename: v.string(),
      format: v.string(),
      location: v.picklist(['cloud_storage', 'local']),
    }),
  ),
  form: DatasetFileRequestSchema,
  json: DatasetFileRequestSchema,
  response: RqIdSchema,
})

export const postApiProjectsIdDatasetExportHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    cloud_storage_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filename: v.optional(v.string()),
    format: v.string(),
    location: v.optional(v.picklist(['cloud_storage', 'local'])),
    save_images: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: RqIdSchema,
})

export const getApiProjectsIdPreviewHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ prefer: v.string() })),
})

export const postApiProjectsBackupIndexHandler = defineHandler({
  query: v.object({
    cloud_storage_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filename: v.optional(v.string()),
    location: v.optional(v.picklist(['cloud_storage', 'local']), 'local'),
    org: v.optional(v.string()),
    org_id: v.optional(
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
  header: v.partial(v.object({ 'x-organization': v.string() })),
  form: ProjectFileRequestSchema,
  json: ProjectFileRequestSchema,
  response: RqIdSchema,
})

export const getApiQualityConflictsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      frame: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      job_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      report_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      severity: v.literal('error'),
      sort: v.string(),
      task_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.picklist([
        'missing_annotation',
        'extra_annotation',
        'mismatching_label',
        'mismatching_direction',
        'mismatching_attributes',
        'mismatching_groups',
        'covered_annotation',
      ]),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedAnnotationConflictListSchema,
})

export const getApiQualityReportsHandler = defineHandler({
  query: v.object({
    filter: v.optional(v.string()),
    include_legacy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    job_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    org: v.optional(v.string()),
    org_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    parent_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    project_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    sort: v.optional(v.string()),
    target: v.optional(v.picklist(['job', 'project', 'task'])),
    task_id: v.optional(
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
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedQualityReportListSchema,
})

export const postApiQualityReportsHandler = defineHandler({
  query: v.partial(v.object({ rq_id: v.string() })),
  json: QualityReportCreateRequestSchema,
  response: v.union([QualityReportSchema, RqIdSchema]),
})

export const getApiQualityReportsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: QualityReportSchema,
})

export const getApiQualityReportsIdConfusionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.file(),
})

export const getApiQualityReportsIdConfusionMatrixHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    format: v.optional(v.picklist(['csv', 'json']), 'json'),
    requirement: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: QualityReportConfusionMatrixSchema,
})

export const getApiQualityReportsIdDataHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ format: v.optional(v.literal('json'), 'json') }),
  response: v.file(),
})

export const getApiQualitySettingsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      inherit: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_type: v.picklist(['project', 'task']),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
      task_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedQualitySettingsListSchema,
})

export const getApiQualitySettingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: QualitySettingsSchema,
})

export const putApiQualitySettingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: QualitySettingsRequestSchema,
  response: QualitySettingsSchema,
})

export const patchApiQualitySettingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedQualitySettingsRequestSchema,
  response: QualitySettingsSchema,
})

export const getApiQualitySettingsRequirementsHandler = defineHandler({
  query: v.partial(
    v.object({
      annotation_type: v.picklist([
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
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filter: v.string(),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      settings_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
      task_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedQualityRequirementListItemListSchema,
})

export const postApiQualitySettingsRequirementsHandler = defineHandler({
  json: QualityRequirementRequestSchema,
  response: QualityRequirementSchema,
})

export const getApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: QualityRequirementSchema,
})

export const putApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: QualityRequirementRequestSchema,
  response: QualityRequirementSchema,
})

export const deleteApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedQualityRequirementRequestSchema,
  response: QualityRequirementSchema,
})

export const postApiQualitySettingsRequirementsBulkHandler = defineHandler({
  json: QualityRequirementBulkCreateRequestSchema,
  response: v.array(QualityRequirementSchema),
})

export const getApiRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      action: v.string(),
      filter: v.string(),
      format: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
      status: v.picklist(['queued', 'started', 'failed', 'finished']),
      subresource: v.string(),
      target: v.string(),
      task_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PaginatedRequestListSchema,
})

export const getApiRequestsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RequestSchema,
})

export const postApiRequestsIdCancelHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getApiSchemaIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      lang: v.picklist([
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
      scheme: v.picklist(['json', 'yaml']),
    }),
  ),
  response: v.object({}),
})

export const getApiServerAboutHandler = defineHandler({ response: AboutSchema })

export const getApiServerAnnotationFormatsHandler = defineHandler({
  response: DatasetFormatsSchema,
})

export const getApiServerPluginsHandler = defineHandler({ response: PluginsSchema })

export const getApiServerShareHandler = defineHandler({
  query: v.partial(v.object({ directory: v.string(), search: v.string() })),
  response: v.array(FileInfoSchema),
})

export const getApiTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      assignee: v.string(),
      dimension: v.picklist(['1d', '2d', '3d']),
      filter: v.string(),
      media_type: v.picklist(['image', 'point_cloud', 'audio']),
      mode: v.picklist(['annotation', 'interpolation']),
      name: v.string(),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      owner: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_name: v.string(),
      search: v.string(),
      sort: v.string(),
      status: v.picklist(['annotation', 'validation', 'completed']),
      subset: v.string(),
      tracker_link: v.string(),
      validation_mode: v.picklist(['gt', 'gt_pool']),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedTaskReadListSchema,
})

export const postApiTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  json: TaskWriteRequestSchema,
  response: TaskReadSchema,
})

export const getApiTasksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TaskReadSchema,
})

export const deleteApiTasksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiTasksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedTaskWriteRequestSchema,
  response: TaskReadSchema,
})

export const getApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: LabeledDataSchema,
})

export const putApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  form: v.object({
    version: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
          }),
        ),
      ),
      [],
    ),
    shapes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            type: ShapeTypeSchema,
            occluded: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            outside: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            z_order: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            rotation: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(360),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            points: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                ),
              ),
            ),
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            score: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            elements: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    type: ShapeTypeSchema,
                    occluded: v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    outside: v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    z_order: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    rotation: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(0),
                          v.maxValue(360),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    points: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                    ),
                    id: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                    ),
                    label_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    group: v.pipe(
                      v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 0 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(0),
                            ),
                          ),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                    frame: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    attributes: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            spec_id: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            value: v.pipe(v.string(), v.maxCodePoints(4096)),
                          }),
                        ),
                      ),
                      [],
                    ),
                    score: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(0),
                          v.maxValue(1),
                        ),
                        '1',
                      ),
                      v.metadata({ default: 1 }),
                    ),
                  }),
                ),
              ),
            ),
          }),
        ),
      ),
      [],
    ),
    tracks: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            shapes: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  type: ShapeTypeSchema,
                  occluded: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  outside: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  z_order: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      '0',
                    ),
                    v.metadata({ default: 0 }),
                  ),
                  rotation: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(0),
                        v.maxValue(360),
                      ),
                      '0',
                    ),
                    v.metadata({ default: 0 }),
                  ),
                  points: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                  ),
                  attributes: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.object({
                          spec_id: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          value: v.pipe(v.string(), v.maxCodePoints(4096)),
                        }),
                      ),
                    ),
                    [],
                  ),
                  id: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                  ),
                  frame: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                }),
              ),
            ),
            elements: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    id: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                    ),
                    label_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    group: v.pipe(
                      v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 0 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(0),
                            ),
                          ),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                    frame: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    attributes: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            spec_id: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            value: v.pipe(v.string(), v.maxCodePoints(4096)),
                          }),
                        ),
                      ),
                      [],
                    ),
                    shapes: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.object({
                          type: ShapeTypeSchema,
                          occluded: v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            'false',
                          ),
                          outside: v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            'false',
                          ),
                          z_order: v.pipe(
                            v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              '0',
                            ),
                            v.metadata({ default: 0 }),
                          ),
                          rotation: v.pipe(
                            v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(0),
                                v.maxValue(360),
                              ),
                              '0',
                            ),
                            v.metadata({ default: 0 }),
                          ),
                          points: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                              ),
                            ),
                          ),
                          attributes: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.object({
                                  spec_id: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  value: v.pipe(v.string(), v.maxCodePoints(4096)),
                                }),
                              ),
                            ),
                            [],
                          ),
                          id: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                          ),
                          frame: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ),
          }),
        ),
      ),
      [],
    ),
    intervals: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            score: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            start: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.description('Must be within the task frame bounds.'),
            ),
            stop: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                ),
              ),
              v.description('Exclusive interval end. May be one greater than the task stop frame.'),
            ),
          }),
        ),
      ),
      [],
    ),
  }),
  json: LabeledDataRequestSchema,
})

export const postApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    cloud_storage_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filename: v.optional(v.string()),
    format: v.optional(v.string()),
    import_mode: v.optional(v.picklist(['append', 'replace']), 'replace'),
    location: v.optional(v.picklist(['cloud_storage', 'local'])),
    use_default_location: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  form: AnnotationFileRequestSchema,
  json: AnnotationFileRequestSchema,
  response: RqIdSchema,
})

export const deleteApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ action: v.picklist(['create', 'delete', 'update']) }),
  form: v.object({
    version: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
          }),
        ),
      ),
      [],
    ),
    shapes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            type: ShapeTypeSchema,
            occluded: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            outside: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            z_order: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            rotation: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(360),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            points: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                ),
              ),
            ),
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            score: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            elements: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    type: ShapeTypeSchema,
                    occluded: v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    outside: v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    z_order: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    rotation: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(0),
                          v.maxValue(360),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    points: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                        ),
                      ),
                    ),
                    id: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                    ),
                    label_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    group: v.pipe(
                      v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 0 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(0),
                            ),
                          ),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                    frame: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    attributes: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            spec_id: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            value: v.pipe(v.string(), v.maxCodePoints(4096)),
                          }),
                        ),
                      ),
                      [],
                    ),
                    score: v.pipe(
                      v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(0),
                          v.maxValue(1),
                        ),
                        '1',
                      ),
                      v.metadata({ default: 1 }),
                    ),
                  }),
                ),
              ),
            ),
          }),
        ),
      ),
      [],
    ),
    tracks: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            frame: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            shapes: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  type: ShapeTypeSchema,
                  occluded: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  outside: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  z_order: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      '0',
                    ),
                    v.metadata({ default: 0 }),
                  ),
                  rotation: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(0),
                        v.maxValue(360),
                      ),
                      '0',
                    ),
                    v.metadata({ default: 0 }),
                  ),
                  points: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      ),
                    ),
                  ),
                  attributes: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.object({
                          spec_id: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          value: v.pipe(v.string(), v.maxCodePoints(4096)),
                        }),
                      ),
                    ),
                    [],
                  ),
                  id: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                  ),
                  frame: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                }),
              ),
            ),
            elements: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    id: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                    ),
                    label_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    group: v.pipe(
                      v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 0 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(0),
                            ),
                          ),
                        ),
                        '0',
                      ),
                      v.metadata({ default: 0 }),
                    ),
                    source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                    frame: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    attributes: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            spec_id: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            value: v.pipe(v.string(), v.maxCodePoints(4096)),
                          }),
                        ),
                      ),
                      [],
                    ),
                    shapes: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.object({
                          type: ShapeTypeSchema,
                          occluded: v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            'false',
                          ),
                          outside: v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            'false',
                          ),
                          z_order: v.pipe(
                            v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              '0',
                            ),
                            v.metadata({ default: 0 }),
                          ),
                          rotation: v.pipe(
                            v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(0),
                                v.maxValue(360),
                              ),
                              '0',
                            ),
                            v.metadata({ default: 0 }),
                          ),
                          points: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                              ),
                            ),
                          ),
                          attributes: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.object({
                                  spec_id: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  value: v.pipe(v.string(), v.maxCodePoints(4096)),
                                }),
                              ),
                            ),
                            [],
                          ),
                          id: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                          ),
                          frame: v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ),
          }),
        ),
      ),
      [],
    ),
    intervals: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
            ),
            label_id: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            group: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                  ),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
            attributes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    spec_id: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    value: v.pipe(v.string(), v.maxCodePoints(4096)),
                  }),
                ),
              ),
              [],
            ),
            score: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            start: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.description('Must be within the task frame bounds.'),
            ),
            stop: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                ),
              ),
              v.description('Exclusive interval end. May be one greater than the task stop frame.'),
            ),
          }),
        ),
      ),
      [],
    ),
  }),
  json: PatchedLabeledDataRequestSchema,
  response: LabeledDataSchema,
})

export const postApiTasksIdBackupExportHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    cloud_storage_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filename: v.optional(v.string()),
    lightweight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    location: v.optional(v.picklist(['cloud_storage', 'local'])),
  }),
  response: RqIdSchema,
})

export const getApiTasksIdDataIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    number: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    quality: v.optional(v.picklist(['compressed', 'original'])),
    type: v.picklist(['chunk', 'context_image', 'frame']),
  }),
})

export const postApiTasksIdDataIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(
    v.object({
      'upload-finish': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'upload-multiple': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'upload-start': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  form: v.pipe(
    v.object({
      chunk_size: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Maximum number of frames per chunk'),
        ),
      ),
      image_quality: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.description(
            'Image quality to use during annotation, required for image and video-based tasks',
          ),
        ),
      ),
      start_frame: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          v.description('First frame index'),
        ),
      ),
      stop_frame: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          v.description('Last frame index'),
        ),
      ),
      frame_filter: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description("Frame filter. The only supported syntax is: 'step=N'"),
        ),
      ),
      client_files: v.pipe(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
          [],
        ),
        v.description(
          '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        ),
      ),
      server_files: v.pipe(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
          ),
          [],
        ),
        v.description(
          '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        ),
      ),
      remote_files: v.pipe(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
          ),
          [],
        ),
        v.description(
          '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        ),
      ),
      use_zip_chunks: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
        ),
      ),
      server_files_exclude: v.pipe(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
          ),
          [],
        ),
        v.description(
          "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
        ),
      ),
      cloud_storage_id: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description(
            'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      use_cache: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
        ),
      ),
      copy_data: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
        ),
      ),
      storage_method: v.optional(StorageMethodSchema),
      sorting_method: v.optional(SortingMethodSchema),
      filename_pattern: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
          ),
        ),
      ),
      job_file_mapping: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
              ),
            ),
          ),
          v.description(
            '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      upload_file_order: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
          ),
          v.description(
            'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      validation_params: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.object({
              mode: ValidationModeSchema,
              frame_selection_method: v.optional(FrameSelectionMethodSchema),
              random_seed: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  v.description(
                    'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
                  ),
                ),
              ),
              frames: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
                  ),
                  v.description(
                    'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
                  ),
                  v.metadata({ writeOnly: true }),
                ),
              ),
              frame_count: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description(
                    'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                  ),
                ),
              ),
              frame_share: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                  ),
                ),
              ),
              frames_per_job_count: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description(
                    'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                  ),
                ),
              ),
              frames_per_job_share: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                  ),
                ),
              ),
            }),
          ),
        ),
      ),
    }),
    v.description(
      'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
    ),
  ),
  json: DataRequestSchema,
  response: DataResponseSchema,
})

export const getApiTasksIdDataMetaHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DataMetaReadSchema,
})

export const patchApiTasksIdDataMetaHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedDataMetaWriteRequestSchema,
  response: DataMetaReadSchema,
})

export const postApiTasksIdDatasetExportHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    cloud_storage_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filename: v.optional(v.string()),
    format: v.string(),
    location: v.optional(v.picklist(['cloud_storage', 'local'])),
    save_images: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: RqIdSchema,
})

export const getApiTasksIdPreviewHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ prefer: v.string() })),
})

export const getApiTasksIdStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: RqStatusSchema,
})

export const getApiTasksIdValidationLayoutHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TaskValidationLayoutReadSchema,
})

export const patchApiTasksIdValidationLayoutHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedTaskValidationLayoutWriteRequestSchema,
  response: TaskValidationLayoutReadSchema,
})

export const postApiTasksBackupIndexHandler = defineHandler({
  query: v.object({
    cloud_storage_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    filename: v.optional(v.string()),
    location: v.optional(v.picklist(['cloud_storage', 'local']), 'local'),
    org: v.optional(v.string()),
    org_id: v.optional(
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
  header: v.partial(v.object({ 'x-organization': v.string() })),
  form: TaskFileRequestSchema,
  json: TaskFileRequestSchema,
  response: RqIdSchema,
})

export const getApiUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      first_name: v.string(),
      is_active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      last_name: v.string(),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      sort: v.string(),
      username: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedMetaUserListSchema,
})

export const getApiUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: MetaUserSchema,
})

export const deleteApiUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedUserRequestSchema,
  response: MetaUserSchema,
})

export const getApiUsersSelfHandler = defineHandler({ response: MetaUserSchema })

export const getApiWebhooksHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      owner: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      sort: v.string(),
      target_url: v.string(),
      type: v.picklist(['organization', 'project', 'server']),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  response: PaginatedWebhookReadListSchema,
})

export const postApiWebhooksHandler = defineHandler({
  query: v.partial(
    v.object({
      org: v.string(),
      org_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-organization': v.string() })),
  json: WebhookWriteRequestSchema,
  response: WebhookReadSchema,
})

export const getApiWebhooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: WebhookReadSchema,
})

export const putApiWebhooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WebhookWriteRequestSchema,
  response: WebhookReadSchema,
})

export const deleteApiWebhooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiWebhooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PatchedWebhookWriteRequestSchema,
  response: WebhookReadSchema,
})

export const getApiWebhooksIdDeliveriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PaginatedWebhookDeliveryReadListSchema,
})

export const getApiWebhooksIdDeliveriesDeliveryIdHandler = defineHandler({
  param: v.object({
    delivery_id: v.pipe(v.string(), v.regex(/^\d+$/)),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: WebhookDeliveryReadSchema,
})

export const postApiWebhooksIdDeliveriesDeliveryIdRedeliveryHandler = defineHandler({
  param: v.object({
    delivery_id: v.pipe(v.string(), v.regex(/^\d+$/)),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postApiWebhooksIdPingHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: WebhookDeliveryReadSchema,
})

export const getApiWebhooksEventsHandler = defineHandler({
  query: v.object({
    type: v.optional(v.picklist(['all', 'organization', 'project', 'server']), 'all'),
  }),
  response: EventsSchema,
})
