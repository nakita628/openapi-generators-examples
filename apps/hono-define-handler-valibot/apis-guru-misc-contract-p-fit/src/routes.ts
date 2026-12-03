import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TokenRoleModelSchema = v.object({
  document_id: v.optional(v.pipe(v.string(), v.description('limited to a document'))),
  inbox: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  ),
  role: v.pipe(
    v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
    v.metadata({ examples: ['abcdef123456789abcdef123'] }),
  ),
})

export type TokenRoleModel = v.InferOutput<typeof TokenRoleModelSchema>

export const APIKeyModelSchema = v.object({
  active: v.pipe(v.boolean(), v.description('Is the API Key active or not')),
  expire_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date at which the API Key will expire'),
    ),
  ),
  roles: v.optional(v.pipe(v.array(TokenRoleModelSchema), v.description('the user roles'))),
  token: v.pipe(v.string(), v.description('Token value')),
  user: v.pipe(v.string(), v.description('Bearer user')),
})

export type APIKeyModel = v.InferOutput<typeof APIKeyModelSchema>

export const APIKeyRequestSchema = v.strictObject({
  active: v.optional(v.pipe(v.boolean(), v.description('Is the API Key active or not'))),
  expire_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration date'),
    ),
  ),
  roles: v.pipe(
    v.array(TokenRoleModelSchema),
    v.description('Roles to grant to this token bearer'),
  ),
  user: v.pipe(v.string(), v.description('User to give to the bearer')),
})

export type APIKeyRequest = v.InferOutput<typeof APIKeyRequestSchema>

export const FilterOIdModelDocSchema = v.partial(
  v.object({
    $oid: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.description('Document ID'),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  }),
)

export type FilterOIdModelDoc = v.InferOutput<typeof FilterOIdModelDocSchema>

export const FilterOIdModelSchema = v.partial(
  v.object({
    $oid: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.description('Inbox ID'),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  }),
)

export type FilterOIdModel = v.InferOutput<typeof FilterOIdModelSchema>

export const FilterOIdListModelSchema = v.partial(v.object({ $in: v.array(FilterOIdModelSchema) }))

export type FilterOIdListModel = v.InferOutput<typeof FilterOIdListModelSchema>

export const FilterTimingsFieldModelSchema = v.partial(
  v.object({ timeFrom: v.string(), timeTo: v.string() }),
)

export type FilterTimingsFieldModel = v.InferOutput<typeof FilterTimingsFieldModelSchema>

export const FilterTimeModelSchema = v.partial(
  v.object({
    $gt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    $gte: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    $lt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    $lte: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type FilterTimeModel = v.InferOutput<typeof FilterTimeModelSchema>

export const FilterTimingsModelSchema = v.partial(
  v.object({
    done_time: FilterTimeModelSchema,
    feedback_time: FilterTimeModelSchema,
    receive_time: FilterTimeModelSchema,
    review_start_time: FilterTimeModelSchema,
    start_time: FilterTimeModelSchema,
  }),
)

export type FilterTimingsModel = v.InferOutput<typeof FilterTimingsModelSchema>

export const FilterModelSchema = v.partial(
  v.object({
    _id: FilterOIdModelDocSchema,
    inbox: FilterOIdListModelSchema,
    timing_fields: FilterTimingsFieldModelSchema,
    timings: FilterTimingsModelSchema,
  }),
)

export type FilterModel = v.InferOutput<typeof FilterModelSchema>

export const AggregationPipelinePostSchema = v.partial(
  v.object({
    filter: FilterModelSchema,
    type: v.pipe(
      v.picklist([
        'inbox',
        'get-todo-count',
        'get-todo-escalated-count',
        'get-oldest-todo',
        'get-oldest-escalated-todo',
        'get-finished-me',
        'get-finished-team',
        'next-document',
        'prev-document',
        'get-next-uuid',
        'avg-time',
      ]),
      v.metadata({ examples: ['inbox'] }),
    ),
  }),
)

export type AggregationPipelinePost = v.InferOutput<typeof AggregationPipelinePostSchema>

export const AnnotationOptionsSchema = v.object({
  add_text: v.optional(v.boolean(), false),
  include: v.optional(v.boolean(), false),
})

export type AnnotationOptions = v.InferOutput<typeof AnnotationOptionsSchema>

export const AuthModelSchema = v.object({
  password: v.pipe(v.string(), v.description('the user password')),
  username: v.pipe(v.string(), v.description('the user username')),
})

export type AuthModel = v.InferOutput<typeof AuthModelSchema>

export const ChangePasswordModelPostSchema = v.partial(
  v.object({
    new_password: v.pipe(v.string(), v.description("the new user's password")),
    old_password: v.pipe(v.string(), v.description("the old user's password")),
  }),
)

export type ChangePasswordModelPost = v.InferOutput<typeof ChangePasswordModelPostSchema>

export const SequenceColumnsAtomModelSchema = v.partial(
  v.object({ checked: v.boolean(), field: v.string(), label: v.string() }),
)

export type SequenceColumnsAtomModel = v.InferOutput<typeof SequenceColumnsAtomModelSchema>

export const ColumnsHeadersSchema = v.partial(
  v.object({
    columns_headers: v.array(SequenceColumnsAtomModelSchema),
    inline_headers: v.array(SequenceColumnsAtomModelSchema),
  }),
)

export type ColumnsHeaders = v.InferOutput<typeof ColumnsHeadersSchema>

export const RoutingAtomSchema = v.partial(
  v.object({ and_conditions: v.object({}), target: v.string() }),
)

export type RoutingAtom = v.InferOutput<typeof RoutingAtomSchema>

export const ConnectionModelPostSchema = v.object({
  event: v.pipe(
    v.picklist([
      'document_predict',
      'document_evaluate',
      'document_text',
      'document_split',
      'document_delete',
    ]),
    v.metadata({ examples: ['document_predict'] }),
  ),
  integration: v.pipe(
    v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
    v.metadata({ examples: ['abcdef123456789abcdef123'] }),
  ),
  routing: v.optional(v.array(RoutingAtomSchema)),
  scope: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  ),
  what: v.pipe(
    v.picklist(['original', 'reply_to', 'ready', 'submit']),
    v.metadata({ examples: ['original'] }),
  ),
})

export type ConnectionModelPost = v.InferOutput<typeof ConnectionModelPostSchema>

export const ConnectionModelGetSchema = v.intersect([
  ConnectionModelPostSchema,
  v.object({ id: v.string() }),
])

export type ConnectionModelGet = v.InferOutput<typeof ConnectionModelGetSchema>

export const CustomAtomSchema = v.partial(v.object({}))

export type CustomAtom = v.InferOutput<typeof CustomAtomSchema>

export const ExcelAtomSchema = v.object({
  add_automation_blockers: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  add_confidence: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  add_text: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  enable_key_value: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  multiple_value_separator: v.optional(
    v.pipe(v.pipe(v.string(), v.codePoints(1)), v.metadata({ examples: [';'] })),
  ),
})

export type ExcelAtom = v.InferOutput<typeof ExcelAtomSchema>

export const FilterAtomSchema = v.object({
  end_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  list: v.optional(v.array(v.string())),
  start_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  type: v.pipe(v.picklist(['project', 'inbox', 'document']), v.metadata({ examples: ['project'] })),
})

export type FilterAtom = v.InferOutput<typeof FilterAtomSchema>

export const CustomOutputPostSchema = v.partial(
  v.object({ custom: CustomAtomSchema, excel: ExcelAtomSchema, filter: FilterAtomSchema }),
)

export type CustomOutputPost = v.InferOutput<typeof CustomOutputPostSchema>

export const DashboardSettingsModelGetSchema = v.partial(
  v.object({
    autolearning: v.boolean(),
    dashboard_timeout: v.pipe(v.number(), v.integer()),
    default_date_range: v.object({}),
    default_inbox_size: v.object({}),
    default_inbox_sorting: v.object({}),
    flexible_filters: v.array(v.object({})),
    navigation_menu: v.object({}),
    process_unreadable: v.boolean(),
    sequence_columns_of_inbox: ColumnsHeadersSchema,
    show_digital_annotations: v.boolean(),
    show_filters: v.object({}),
    show_inbox_actions: v.object({}),
    studio_format_options: v.object({}),
    upload_options: v.object({}),
    welcome_counters: v.boolean(),
    welcome_counters_options: v.object({}),
  }),
)

export type DashboardSettingsModelGet = v.InferOutput<typeof DashboardSettingsModelGetSchema>

export const DashboardSettingsModelPatchSchema = v.partial(
  v.object({ scope: v.string(), settings: DashboardSettingsModelGetSchema }),
)

export type DashboardSettingsModelPatch = v.InferOutput<typeof DashboardSettingsModelPatchSchema>

export const DataRetentionAtomModelSchema = v.object({
  age: v.pipe(v.optional(v.pipe(v.number(), v.integer()), -1), v.metadata({ examples: [30] })),
  how: v.pipe(
    v.optional(v.picklist(['FULL', 'SOURCE_FILES']), 'FULL'),
    v.metadata({ examples: ['FULL'] }),
  ),
  what: v.pipe(v.optional(v.picklist(['ALL', 'DONE']), 'ALL'), v.metadata({ examples: ['ALL'] })),
})

export type DataRetentionAtomModel = v.InferOutput<typeof DataRetentionAtomModelSchema>

export const ScopeModelSchema = v.partial(v.object({ id: v.string(), level: v.string() }))

export type ScopeModel = v.InferOutput<typeof ScopeModelSchema>

export const DataRetentionModelSchema = v.partial(
  v.object({ scope: ScopeModelSchema, settings: v.array(DataRetentionAtomModelSchema) }),
)

export type DataRetentionModel = v.InferOutput<typeof DataRetentionModelSchema>

export const DataRetentionModelPatchSchema = v.partial(
  v.object({ settings: v.array(DataRetentionAtomModelSchema) }),
)

export type DataRetentionModelPatch = v.InferOutput<typeof DataRetentionModelPatchSchema>

export const DocumentIdsSchema = v.partial(
  v.object({
    document_ids: v.array(
      v.pipe(v.string(), v.metadata({ examples: ['abcdef123456789abcdef123'] })),
    ),
  }),
)

export type DocumentIds = v.InferOutput<typeof DocumentIdsSchema>

export const StateModelGetSchema = v.partial(
  v.object({
    by: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
    since: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    value: v.boolean(),
  }),
)

export type StateModelGet = v.InferOutput<typeof StateModelGetSchema>

export const FileModelGetSchema = v.partial(
  v.object({
    embedded_attachment: v.boolean(),
    filehash: v.string(),
    filename: v.string(),
    leaf: v.boolean(),
    page: v.pipe(v.number(), v.integer()),
    page_count: v.pipe(v.number(), v.integer()),
  }),
)

export type FileModelGet = v.InferOutput<typeof FileModelGetSchema>

export const StatusDataModelSchema = v.partial(
  v.object({
    archived: v.boolean(),
    data: v.boolean(),
    escalate: v.boolean(),
    feedback: v.boolean(),
    lock: v.boolean(),
    ready_accepted: v.boolean(),
    ready_attempts: v.pipe(v.number(), v.integer()),
    reject: v.boolean(),
    reject_accepted: v.boolean(),
    reject_attempts: v.pipe(v.number(), v.integer()),
    sampling: v.boolean(),
    submit_accepted: v.boolean(),
    submit_attempts: v.pipe(v.number(), v.integer()),
    success: v.boolean(),
  }),
)

export type StatusDataModel = v.InferOutput<typeof StatusDataModelSchema>

export const TimingsModelGetSchema = v.partial(
  v.object({
    done_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    feedback_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    processing_period: v.number(),
    receive_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    start_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    submit_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TimingsModelGet = v.InferOutput<typeof TimingsModelGetSchema>

export const DocumentModelGetSchema = v.object({
  escalate: v.optional(StateModelGetSchema),
  feedback: v.optional(v.object({})),
  files: v.optional(v.array(FileModelGetSchema)),
  flag_for_review: v.optional(v.boolean()),
  id: v.string(),
  inbox: v.pipe(
    v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
    v.metadata({ examples: ['abcdef123456789abcdef123'] }),
  ),
  last_version: v.optional(v.string()),
  lock: v.optional(StateModelGetSchema),
  meta_information: v.optional(v.object({})),
  opened_by: v.optional(v.array(StateModelGetSchema)),
  original_filename: v.string(),
  page_count: v.pipe(v.number(), v.integer()),
  prediction: v.optional(v.object({})),
  reject: v.optional(StateModelGetSchema),
  status_data: v.optional(StatusDataModelSchema),
  submitted: v.optional(StateModelGetSchema),
  timings: v.optional(TimingsModelGetSchema),
  usage_data: v.optional(v.object({})),
  versions: v.optional(v.array(v.object({}))),
})

export type DocumentModelGet = v.InferOutput<typeof DocumentModelGetSchema>

export const DocumentModelPaginatedSchema = v.partial(
  v.object({
    page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page number')),
    per_page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    results: v.array(DocumentModelGetSchema),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of results')),
  }),
)

export type DocumentModelPaginated = v.InferOutput<typeof DocumentModelPaginatedSchema>

export const DocumentTypeModelSchema = v.object({
  display_name: v.optional(v.string()),
  field_name: v.string(),
})

export type DocumentTypeModel = v.InferOutput<typeof DocumentTypeModelSchema>

export const DocumentTypeModelGetSchema = v.partial(
  v.object({ document_types: v.array(DocumentTypeModelSchema) }),
)

export type DocumentTypeModelGet = v.InferOutput<typeof DocumentTypeModelGetSchema>

export const EnrichmentModelPostSchema = v.partial(v.object({}))

export type EnrichmentModelPost = v.InferOutput<typeof EnrichmentModelPostSchema>

export const EvaluationAtomSchema = v.object({
  gold: v.string(),
  text: v.string(),
  textual_coord: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(6)),
  visual_coord: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(6))),
})

export type EvaluationAtom = v.InferOutput<typeof EvaluationAtomSchema>

export const EvaluationsOptionsSchema = v.object({
  additional_column: v.optional(v.string()),
  include: v.optional(v.boolean(), false),
})

export type EvaluationsOptions = v.InferOutput<typeof EvaluationsOptionsSchema>

export const ExtraModelSchema = v.partial(
  v.object({
    entity_id: v.pipe(
      v.string(),
      v.description('your entity id'),
      v.metadata({ examples: ['spn:d6b4feb1-a0bb-408a-b813-6e4eba3e5fef'] }),
    ),
    specification_url: v.pipe(
      v.string(),
      v.description('Federation metadata document'),
      v.metadata({
        examples: [
          'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/federationmetadata/2007-06/federationmetadata.xml',
        ],
      }),
    ),
  }),
)

export type ExtraModel = v.InferOutput<typeof ExtraModelSchema>

export const SpanDictModelSchema = v.partial(v.object({ '*': v.record(v.string(), v.string()) }))

export type SpanDictModel = v.InferOutput<typeof SpanDictModelSchema>

export const FieldSettingsModelSchema = v.partial(
  v.object({
    default_value: v.string(),
    expected_pattern: v.string(),
    nested_field_patterns: SpanDictModelSchema,
    override_default_patterns: v.boolean(),
  }),
)

export type FieldSettingsModel = v.InferOutput<typeof FieldSettingsModelSchema>

export const FieldSettingsDictModelSchema = v.partial(
  v.object({ '*': v.record(v.string(), FieldSettingsModelSchema) }),
)

export type FieldSettingsDictModel = v.InferOutput<typeof FieldSettingsDictModelSchema>

export const FieldsInMetadataSchema = v.partial(
  v.object({
    annotations: v.array(v.string()),
    lines: v.array(v.string()),
    meta_information: v.array(v.string()),
  }),
)

export type FieldsInMetadata = v.InferOutput<typeof FieldsInMetadataSchema>

export const OptionModelSchema = v.object({
  active: v.boolean(),
  display_name: v.optional(v.string()),
  name: v.string(),
})

export type OptionModel = v.InferOutput<typeof OptionModelSchema>

export const LabelModelSchema = v.object({
  category: v.pipe(
    v.optional(v.picklist(['annotation', 'tag', 'separator', 'computed']), 'annotation'),
    v.metadata({ examples: ['annotation'] }),
  ),
  count_in_evaluation: v.pipe(
    v.optional(v.boolean(), true),
    v.description('A flag that determines whether to count this field for evaluation'),
  ),
  description: v.optional(v.pipe(v.string(), v.description('A description of this field'))),
  display_name: v.optional(v.string()),
  field_name: v.string(),
  formula: v.optional(
    v.pipe(v.string(), v.description('An excel-like formula for conditional logic')),
  ),
  initialized: v.optional(v.boolean(), true),
  is_library: v.optional(v.boolean(), false),
  mandatory: v.optional(v.boolean(), true),
  mandatory_if: v.optional(
    v.pipe(v.object({}), v.description('A value to decide if mandatory based on other field')),
  ),
  multiple: v.optional(v.boolean(), true),
  options: v.optional(v.array(OptionModelSchema)),
  scope: v.pipe(
    v.optional(v.picklist(['document', 'page', 'section']), 'section'),
    v.metadata({ examples: ['section'] }),
  ),
  type: v.pipe(
    v.optional(
      v.picklist([
        'string',
        'date',
        'integer',
        'float',
        'currency',
        'alphanumeric',
        'national_identification_number_be',
        'boolean',
        'datetime',
        'address',
      ]),
      'string',
    ),
    v.metadata({ examples: ['string'] }),
  ),
  visible: v.optional(v.boolean(), true),
  visible_if: v.optional(v.pipe(v.object({}), v.description('A value to decide if shown in UI'))),
})

export type LabelModel = v.InferOutput<typeof LabelModelSchema>

export const SectionModelSchema = v.object({
  name: v.string(),
  page: v.pipe(v.number(), v.integer()),
})

export type SectionModel = v.InferOutput<typeof SectionModelSchema>

export const TableModelSchema = v.object({
  collapsed: v.optional(v.boolean()),
  columns: v.optional(v.array(LabelModelSchema)),
  contains_line_items: v.optional(v.boolean()),
  initialized: v.optional(v.boolean()),
  label: v.optional(v.string()),
  scope: v.pipe(
    v.optional(v.picklist(['document', 'page', 'section']), 'section'),
    v.metadata({ examples: ['section'] }),
  ),
})

export type TableModel = v.InferOutput<typeof TableModelSchema>

export const FormatModelGetSchema = v.object({
  document_types: v.optional(v.array(DocumentTypeModelSchema)),
  id: v.string(),
  labels: v.optional(v.array(LabelModelSchema)),
  name: v.optional(v.string()),
  separators: v.optional(v.array(SectionModelSchema), []),
  table_types: v.optional(v.array(TableModelSchema)),
})

export type FormatModelGet = v.InferOutput<typeof FormatModelGetSchema>

export const FormatModelPatchSchema = v.object({
  display_name: v.optional(v.string()),
  document_types: v.optional(v.array(DocumentTypeModelSchema)),
  labels: v.optional(v.array(LabelModelSchema)),
  name: v.optional(v.string()),
  separators: v.optional(v.array(SectionModelSchema), []),
  table_types: v.optional(v.array(TableModelSchema)),
})

export type FormatModelPatch = v.InferOutput<typeof FormatModelPatchSchema>

export const FormatModelPostSchema = v.object({
  display_name: v.optional(v.string()),
  document_types: v.optional(v.array(DocumentTypeModelSchema)),
  labels: v.array(LabelModelSchema),
  name: v.string(),
  separators: v.optional(v.array(SectionModelSchema), []),
  table_types: v.optional(v.array(TableModelSchema)),
})

export type FormatModelPost = v.InferOutput<typeof FormatModelPostSchema>

export const InboxModelPostSchema = v.object({
  name: v.string(),
  project: v.pipe(
    v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
    v.metadata({ examples: ['abcdef123456789abcdef123'] }),
  ),
})

export type InboxModelPost = v.InferOutput<typeof InboxModelPostSchema>

export const InboxModelGetSchema = v.intersect([InboxModelPostSchema, v.object({ id: v.string() })])

export type InboxModelGet = v.InferOutput<typeof InboxModelGetSchema>

export const InboxModelPatchSchema = v.partial(
  v.object({
    name: v.string(),
    project: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  }),
)

export type InboxModelPatch = v.InferOutput<typeof InboxModelPatchSchema>

export const IntegrationModelGetSchema = v.partial(
  v.object({
    type: v.pipe(
      v.picklist([
        'webhook',
        'dropbox',
        'office365',
        'email',
        'imap',
        'sftp',
        'smtp',
        'service_bus',
      ]),
      v.metadata({ examples: ['webhook'] }),
    ),
  }),
)

export type IntegrationModelGet = v.InferOutput<typeof IntegrationModelGetSchema>

export const KeyValyePairSettingsModelSchema = v.partial(
  v.object({
    classification_cutoff: v.pipe(v.number(), v.integer()),
    rule_config: v.object({}),
    splitting_cutoff: v.pipe(v.number(), v.integer()),
    uer_pre_config: v.object({}),
  }),
)

export type KeyValyePairSettingsModel = v.InferOutput<typeof KeyValyePairSettingsModelSchema>

export const MetadataOptionsSchema = v.object({
  columns: v.optional(v.array(v.string())),
  fields: v.optional(FieldsInMetadataSchema),
  include: v.optional(v.boolean(), false),
  rename: v.optional(v.object({})),
})

export type MetadataOptions = v.InferOutput<typeof MetadataOptionsSchema>

export const PermissionsModelSchema = v.object({
  create_dropbox_user: v.optional(v.boolean(), false),
  create_inbox: v.optional(v.boolean(), false),
  create_webhook: v.optional(v.boolean(), false),
  de_escalate_document: v.optional(v.boolean(), false),
  delete_tenant: v.optional(v.boolean(), false),
  delete_webhook: v.optional(v.boolean(), false),
  edit_backend_settings: v.optional(v.boolean(), false),
  edit_beats: v.optional(v.boolean(), false),
  edit_dashboard_settings: v.optional(v.boolean(), false),
  edit_data_retention_settings: v.optional(v.boolean(), false),
  edit_flow_settings: v.optional(v.boolean(), false),
  edit_format_settings: v.optional(v.boolean(), false),
  edit_integration_settings: v.optional(v.boolean(), false),
  edit_integrations: v.optional(v.boolean(), false),
  edit_predictor_settings: v.optional(v.boolean(), false),
  edit_reports: v.optional(v.boolean(), false),
  edit_retention_settings: v.optional(v.boolean(), false),
  edit_review_settings: v.optional(v.boolean(), false),
  edit_roles: v.optional(v.boolean(), false),
  edit_sampling_settings: v.optional(v.boolean(), false),
  edit_security_settings: v.optional(v.boolean(), false),
  edit_templates: v.optional(v.boolean(), false),
  edit_thresholds_settings: v.optional(v.boolean(), false),
  edit_translations: v.optional(v.boolean(), false),
  edit_users: v.optional(v.boolean(), false),
  escalate_document: v.optional(v.boolean(), false),
  never_twice: v.optional(v.boolean(), false),
  pick_next_escalated: v.optional(v.boolean(), false),
  read_beats: v.optional(v.boolean(), false),
  read_data_retention_settings: v.optional(v.boolean(), false),
  read_feedback: v.optional(v.boolean(), false),
  read_integrations: v.optional(v.boolean(), false),
  read_release_notes: v.optional(v.boolean(), false),
  read_reports: v.optional(v.boolean(), false),
  read_thresholds_settings: v.optional(v.boolean(), false),
  read_webhook: v.optional(v.boolean(), false),
  reject_document: v.optional(v.boolean(), false),
  release_lock: v.optional(v.boolean(), false),
  review: v.optional(v.boolean(), false),
  submit: v.optional(v.boolean(), false),
  update_webhook: v.optional(v.boolean(), false),
  upload: v.optional(v.boolean(), false),
  versions: v.optional(v.boolean(), false),
  view_api_keys: v.optional(v.boolean(), false),
  view_list: v.optional(v.boolean(), false),
  view_projects: v.optional(v.boolean(), false),
  view_statistics: v.optional(v.boolean(), false),
  view_templates: v.optional(v.boolean(), false),
  write_feedback: v.optional(v.boolean(), false),
  write_release_notes: v.optional(v.boolean(), false),
})

export type PermissionsModel = v.InferOutput<typeof PermissionsModelSchema>

export const TableExtractionSettingsModelSchema = v.partial(
  v.object({ field_settings: FieldSettingsDictModelSchema }),
)

export type TableExtractionSettingsModel = v.InferOutput<typeof TableExtractionSettingsModelSchema>

export const PredictorSettingModelSchema = v.partial(
  v.object({
    blacklist: v.object({}),
    expected_values: v.object({}),
    fallback: v.object({}),
    key_value_pairs: KeyValyePairSettingsModelSchema,
    table_extraction_settings: TableExtractionSettingsModelSchema,
    whitelist: v.object({}),
  }),
)

export type PredictorSettingModel = v.InferOutput<typeof PredictorSettingModelSchema>

export const PredictorModelGetSchema = v.intersect([
  PredictorSettingModelSchema,
  v.object({ scope: v.string() }),
])

export type PredictorModelGet = v.InferOutput<typeof PredictorModelGetSchema>

export const ProjectModelPatchSchema = v.partial(
  v.object({
    default_document_type: v.pipe(v.string(), v.description('This format is chosen as fallback')),
    default_format: v.pipe(v.string(), v.description('This format is chosen as fallback')),
    formats: v.pipe(v.array(v.pipe(v.string(), v.description('format IDs'))), v.minLength(1)),
    name: v.string(),
    split_into_sections: v.boolean(),
    sub_page_splitting: v.boolean(),
    timeout: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
  }),
)

export type ProjectModelPatch = v.InferOutput<typeof ProjectModelPatchSchema>

export const ProjectModelPostSchema = v.object({
  default_document_type: v.optional(
    v.pipe(v.string(), v.description('This format is chosen as fallback')),
  ),
  default_format: v.optional(
    v.pipe(v.string(), v.description('This format is chosen as fallback')),
  ),
  formats: v.pipe(v.array(v.pipe(v.string(), v.description('format IDs'))), v.minLength(1)),
  name: v.string(),
  split_into_sections: v.optional(v.boolean(), true),
  sub_page_splitting: v.optional(v.boolean(), false),
  timeout: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] }))),
})

export type ProjectModelPost = v.InferOutput<typeof ProjectModelPostSchema>

export const SimpleIncludeSchema = v.object({ include: v.optional(v.boolean(), false) })

export type SimpleInclude = v.InferOutput<typeof SimpleIncludeSchema>

export const ReportModelPostSchema = v.object({
  annotations: v.optional(AnnotationOptionsSchema),
  automation_blockers: v.optional(SimpleIncludeSchema),
  automation_score: v.optional(SimpleIncludeSchema),
  automation_what_if: v.optional(SimpleIncludeSchema),
  cover: v.optional(SimpleIncludeSchema),
  documents: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
        v.metadata({ examples: ['abcdef123456789abcdef123'] }),
      ),
    ),
  ),
  elapse_time: v.optional(SimpleIncludeSchema),
  evaluations: v.optional(EvaluationsOptionsSchema),
  field_automation: v.optional(SimpleIncludeSchema),
  inboxes: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
        v.metadata({ examples: ['abcdef123456789abcdef123'] }),
      ),
    ),
  ),
  lines: v.optional(SimpleIncludeSchema),
  metadata: v.optional(MetadataOptionsSchema),
  name: v.optional(v.string()),
  page_classification: v.optional(SimpleIncludeSchema),
  projects: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
        v.metadata({ examples: ['abcdef123456789abcdef123'] }),
      ),
    ),
  ),
  sections: v.optional(SimpleIncludeSchema),
  separator: v.optional(v.string(), '|'),
  sources: v.optional(
    v.array(v.pipe(v.picklist(['human', 'machine']), v.metadata({ examples: ['human'] }))),
    ['human', 'machine'],
  ),
  text: v.optional(SimpleIncludeSchema),
  version_name: v.optional(v.string()),
})

export type ReportModelPost = v.InferOutput<typeof ReportModelPostSchema>

export const ReportModelFullGenerateSchema = v.intersect([
  ReportModelPostSchema,
  v.object({
    delivery_method: v.pipe(
      v.optional(v.picklist(['email', 'download']), 'download'),
      v.metadata({ examples: ['email'] }),
    ),
    email: v.optional(v.string()),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
])

export type ReportModelFullGenerate = v.InferOutput<typeof ReportModelFullGenerateSchema>

export const ReportModelGetSchema = v.intersect([
  ReportModelPostSchema,
  v.object({ id: v.string() }),
])

export type ReportModelGet = v.InferOutput<typeof ReportModelGetSchema>

export const ResetPasswordModelPostSchema = v.partial(
  v.object({
    new_password: v.pipe(v.string(), v.description("the new user's password")),
    token: v.pipe(v.string(), v.description('the token to reset the password')),
    user_name: v.pipe(v.string(), v.description('the username')),
  }),
)

export type ResetPasswordModelPost = v.InferOutput<typeof ResetPasswordModelPostSchema>

export const ReviewSettingsModelGetSchema = v.partial(
  v.object({
    default_zoom: v.object({}),
    first_toolbar: v.object({}),
    lock_expiry: v.object({}),
    review_options: v.object({}),
    second_toolbar: v.object({}),
  }),
)

export type ReviewSettingsModelGet = v.InferOutput<typeof ReviewSettingsModelGetSchema>

export const ReviewSettingsModelPatchSchema = v.partial(
  v.object({ scope: v.string(), settings: ReviewSettingsModelGetSchema }),
)

export type ReviewSettingsModelPatch = v.InferOutput<typeof ReviewSettingsModelPatchSchema>

export const RoleModelPostSchema = v.object({
  name: v.string(),
  permissions: PermissionsModelSchema,
})

export type RoleModelPost = v.InferOutput<typeof RoleModelPostSchema>

export const RoleModelGetSchema = v.intersect([RoleModelPostSchema, v.object({ id: v.string() })])

export type RoleModelGet = v.InferOutput<typeof RoleModelGetSchema>

export const RoleModelPatchSchema = v.partial(
  v.object({ name: v.string(), permissions: PermissionsModelSchema }),
)

export type RoleModelPatch = v.InferOutput<typeof RoleModelPatchSchema>

export const RuleConfigModelSchema = v.partial(v.object({ rule_config: v.object({}) }))

export type RuleConfigModel = v.InferOutput<typeof RuleConfigModelSchema>

export const RuleConfigModelGetSchema = v.intersect([
  RuleConfigModelSchema,
  v.object({ scope: v.string() }),
])

export type RuleConfigModelGet = v.InferOutput<typeof RuleConfigModelGetSchema>

export const SamplingModelPatchSchema = v.partial(
  v.object({
    auto_reject_FFR: v.pipe(v.number(), v.integer()),
    auto_submit_FFR: v.pipe(v.number(), v.integer()),
    second_pass_FFR: v.pipe(v.number(), v.integer()),
    second_pass_STP: v.pipe(v.number(), v.integer()),
  }),
)

export type SamplingModelPatch = v.InferOutput<typeof SamplingModelPatchSchema>

export const SamplingModelGetSchema = v.intersect([
  SamplingModelPatchSchema,
  v.object({ scope: v.string() }),
])

export type SamplingModelGet = v.InferOutput<typeof SamplingModelGetSchema>

export const SectionAtomSchema = v.object({
  confidence: v.optional(v.pipe(v.number(), v.integer())),
  document_type: v.optional(v.string()),
  format: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  ),
  page: v.pipe(v.number(), v.integer()),
})

export type SectionAtom = v.InferOutput<typeof SectionAtomSchema>

export const ThresholdModelSchema = v.partial(
  v.object({ annotations: v.object({}), lines: v.object({}), sections: v.object({}) }),
)

export type ThresholdModel = v.InferOutput<typeof ThresholdModelSchema>

export const SettingThresholdModelPatchSchema = v.partial(
  v.object({ thresholds: ThresholdModelSchema }),
)

export type SettingThresholdModelPatch = v.InferOutput<typeof SettingThresholdModelPatchSchema>

export const SettingThresholdModelGetSchema = v.intersect([
  SettingThresholdModelPatchSchema,
  v.object({ scope: v.optional(v.string(), '') }),
])

export type SettingThresholdModelGet = v.InferOutput<typeof SettingThresholdModelGetSchema>

export const SsoConfigModelSchema = v.object({
  extra: v.optional(ExtraModelSchema),
  provider: v.pipe(
    v.string(),
    v.description(
      'usually your company name, only used for visualisation: log in as <provider> employee',
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('saml'), 'saml'),
    v.description('Type of SSO integration, for now only SAML is supported'),
    v.metadata({ examples: ['saml'] }),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('SAML-P sign-on endpoint'),
      v.metadata({
        examples: ['https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2'],
      }),
    ),
  ),
})

export type SsoConfigModel = v.InferOutput<typeof SsoConfigModelSchema>

export const SsoConfigModelGetSchema = v.object({
  extra: v.optional(ExtraModelSchema),
  id: v.string(),
  provider: v.pipe(
    v.string(),
    v.description(
      'usually your company name, only used for visualisation: log in as <provider> employee',
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('saml'), 'saml'),
    v.description('Type of SSO integration, for now only SAML is supported'),
    v.metadata({ examples: ['saml'] }),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('SAML-P sign-on endpoint'),
      v.metadata({
        examples: ['https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2'],
      }),
    ),
  ),
})

export type SsoConfigModelGet = v.InferOutput<typeof SsoConfigModelGetSchema>

export const SsoModelSchema = v.partial(
  v.object({
    token: v.pipe(v.string(), v.description('the access token (JWT for oauth or SAML response)')),
    type: v.pipe(
      v.picklist(['oauth', 'saml']),
      v.description('the type of SSO token'),
      v.metadata({ examples: ['oauth'] }),
    ),
  }),
)

export type SsoModel = v.InferOutput<typeof SsoModelSchema>

export const StatusDataPostSchema = v.partial(
  v.object({
    escalate: StateModelGetSchema,
    last_version: v.string(),
    lock: StateModelGetSchema,
    opened_by: StateModelGetSchema,
    reject: StateModelGetSchema,
    status_data: StatusDataModelSchema,
    submitted: StateModelGetSchema,
    timings: TimingsModelGetSchema,
  }),
)

export type StatusDataPost = v.InferOutput<typeof StatusDataPostSchema>

export const ColumnBoundSchema = v.partial(
  v.object({
    field_name: v.string(),
    x_bounds: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
  }),
)

export type ColumnBound = v.InferOutput<typeof ColumnBoundSchema>

export const TableAnnotationPostSchema = v.partial(
  v.object({
    bottom_right: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(3)),
    columns: v.array(ColumnBoundSchema),
    first_row_y_bounds: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
    header_bottom_y: v.pipe(v.number(), v.integer()),
    name: v.string(),
    top_left: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(3)),
  }),
)

export type TableAnnotationPost = v.InferOutput<typeof TableAnnotationPostSchema>

export const TagFieldModelGetSchema = v.partial(v.object({ tag_fields: v.object({}) }))

export type TagFieldModelGet = v.InferOutput<typeof TagFieldModelGetSchema>

export const TenantModelGetSchema = v.object({ id: v.string() })

export type TenantModelGet = v.InferOutput<typeof TenantModelGetSchema>

export const TenantModelPatchSchema = v.partial(
  v.object({ code: v.pipe(v.number(), v.integer()), email: v.string() }),
)

export type TenantModelPatch = v.InferOutput<typeof TenantModelPatchSchema>

export const TokenModelBaseSchema = v.object({
  roles: v.optional(v.pipe(v.array(TokenRoleModelSchema), v.description('the user roles'))),
  username: v.pipe(v.string(), v.description('the user username')),
})

export type TokenModelBase = v.InferOutput<typeof TokenModelBaseSchema>

export const TokenReplyModelSchema = v.object({ authentication_token: v.string() })

export type TokenReplyModel = v.InferOutput<typeof TokenReplyModelSchema>

export const UserRoleModelSchema = v.object({
  document_id: v.optional(v.pipe(v.string(), v.description('limited to a document'))),
  inbox: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  ),
  role: v.pipe(
    v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
    v.metadata({ examples: ['abcdef123456789abcdef123'] }),
  ),
})

export type UserRoleModel = v.InferOutput<typeof UserRoleModelSchema>

export const UserModelGetSchema = v.object({
  active: v.pipe(v.boolean(), v.description('Inactive users have to reset their password first')),
  confirmed_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: v.string(),
  roles: v.pipe(v.array(UserRoleModelSchema), v.description('the user roles')),
  username: v.pipe(v.string(), v.description('the user username')),
})

export type UserModelGet = v.InferOutput<typeof UserModelGetSchema>

export const UserRoleModelPatchSchema = v.partial(
  v.object({
    inbox: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
    role: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  }),
)

export type UserRoleModelPatch = v.InferOutput<typeof UserRoleModelPatchSchema>

export const UserModelPatchSchema = v.partial(
  v.object({
    roles: v.pipe(v.array(UserRoleModelPatchSchema), v.description('the user roles')),
    username: v.pipe(v.string(), v.description('the user username')),
  }),
)

export type UserModelPatch = v.InferOutput<typeof UserModelPatchSchema>

export const UserModelPostSchema = v.object({
  active: v.pipe(v.boolean(), v.description('Inactive users have to reset their password first')),
  password: v.optional(v.pipe(v.string(), v.description('the user password'))),
  roles: v.pipe(v.array(UserRoleModelSchema), v.description('the user roles')),
  username: v.pipe(v.string(), v.description('the user username')),
})

export type UserModelPost = v.InferOutput<typeof UserModelPostSchema>

export const VersionCompareSchema = v.object({
  cmp_version_1: v.string(),
  cmp_version_2: v.string(),
  name: v.string(),
})

export type VersionCompare = v.InferOutput<typeof VersionCompareSchema>

export const AnnotationsSchema = v.partial(v.object({ string: v.array(EvaluationAtomSchema) }))

export type Annotations = v.InferOutput<typeof AnnotationsSchema>

export const CellsSchema = v.partial(v.object({ string: EvaluationAtomSchema }))

export type Cells = v.InferOutput<typeof CellsSchema>

export const LinesSchema = v.partial(v.object({ string: v.array(CellsSchema) }))

export type Lines = v.InferOutput<typeof LinesSchema>

export const VersionPostSchema = v.object({
  annotations: v.optional(AnnotationsSchema),
  cmp_version: v.optional(v.string()),
  evaluate: v.optional(v.boolean(), true),
  lines: v.optional(LinesSchema),
  name: v.optional(v.string()),
  sections: v.optional(v.array(SectionAtomSchema)),
})

export type VersionPost = v.InferOutput<typeof VersionPostSchema>

export const WorkflowModelSchema = v.partial(
  v.object({ graph: v.object({}), links: v.object({}), nodes: v.object({}) }),
)

export type WorkflowModel = v.InferOutput<typeof WorkflowModelSchema>

export const DictionarySchema = v.partial(v.object({}))

export type Dictionary = v.InferOutput<typeof DictionarySchema>

export const BasicSecurityScheme = {
  description: 'username and password',
  scheme: 'basic',
  type: 'http',
}
export const TokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const APIKeyRequestRequestBody = {
  content: { 'application/json': { schema: APIKeyRequestSchema } },
  required: true,
}
export const ConnectionModelPostRequestBody = {
  content: { 'application/json': { schema: ConnectionModelPostSchema } },
  required: true,
}
export const DocumentIdsRequestBody = {
  content: { 'application/json': { schema: DocumentIdsSchema } },
  required: true,
}
export const IntegrationModelGetRequestBody = {
  content: { 'application/json': { schema: IntegrationModelGetSchema } },
  required: true,
}
export const ReportModelPostRequestBody = {
  content: { 'application/json': { schema: ReportModelPostSchema } },
  required: true,
}
export const TokenModelBaseRequestBody = {
  content: { 'application/json': { schema: TokenModelBaseSchema } },
  required: true,
}
export const DictionaryRequestBody = {
  content: { 'application/json': { schema: DictionarySchema } },
  required: true,
}
export const PostStyleSheetResourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({ file: v.pipe(v.file(), v.description('File to handle')) }),
    },
  },
  required: true,
}

export const AlfredExceptionResponse = { description: 'Handle Alfred specific exceptions' }
export const ConflictErrorResponse = {
  description: 'Handle Conflict exceptions, as they define their own message',
}
export const ExceptionResponse = { description: 'Return JSON instead of HTML for HTTP errors' }
export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const ParseErrorResponse = { description: "When a mask can't be parsed" }

export const getAboutReleaseNotesHandler = defineHandler({})

export const getAboutVersionHandler = defineHandler({})

export const postAuthHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: AuthModelSchema,
  response: TokenReplyModelSchema,
})

export const getAuthApiKeyHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(APIKeyModelSchema),
})

export const postAuthApiKeyHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: APIKeyRequestSchema,
  response: APIKeyModelSchema,
})

export const getAuthApiKeyInboxInboxIdHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(APIKeyModelSchema),
})

export const postAuthApiKeyInboxInboxIdHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: APIKeyRequestSchema,
  response: APIKeyModelSchema,
})

export const getAuthApiKeyKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: APIKeyModelSchema,
})

export const deleteAuthApiKeyKeyHandler = defineHandler({ param: v.object({ key: v.string() }) })

export const patchAuthApiKeyKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: APIKeyModelSchema,
})

export const postAuthEphemeralHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: TokenReplyModelSchema,
})

export const postAuthGetJWTHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: TokenModelBaseSchema,
  response: TokenReplyModelSchema,
})

export const postAuthResetPasswordHandler = defineHandler({ json: ResetPasswordModelPostSchema })

export const postAuthTokenHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: TokenModelBaseSchema,
  response: TokenReplyModelSchema,
})

export const getConnectionsHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(ConnectionModelGetSchema),
})

export const postConnectionsHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: ConnectionModelPostSchema,
  response: ConnectionModelGetSchema,
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connection_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: ConnectionModelGetSchema,
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connection_id: v.string() }),
})

export const patchConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connection_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: ConnectionModelPostSchema,
  response: ConnectionModelGetSchema,
})

export const getDataRetentionSettingsHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(DataRetentionModelSchema),
})

export const getDataRetentionSettingsLevelIdHandler = defineHandler({
  param: v.object({ level: v.string(), id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: DataRetentionModelSchema,
})

export const deleteDataRetentionSettingsLevelIdHandler = defineHandler({
  param: v.object({ level: v.string(), id: v.string() }),
})

export const patchDataRetentionSettingsLevelIdHandler = defineHandler({
  param: v.object({ level: v.string(), id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: DataRetentionModelPatchSchema,
  response: DataRetentionModelSchema,
})

export const postDocumentsIndexHandler = defineHandler({
  form: v.object({
    experimental: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Use the experimental processing workflow'),
      ),
    ),
    file: v.pipe(v.file(), v.description('File to process')),
    inbox_id: v.optional(
      v.pipe(v.string(), v.description('Inbox to use. Default to the **invoice** inbox')),
    ),
    key_value_flag: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description('If true the result will only contains mapping of prediction = value'),
    ),
  }),
})

export const postDocumentsCustomOutputHandler = defineHandler({ json: CustomOutputPostSchema })

export const postDocumentsEnrichHandler = defineHandler({ json: EnrichmentModelPostSchema })

export const postDocumentsFileQueryDataTypeHandler = defineHandler({
  param: v.object({ data_type: v.optional(v.string(), 'document') }),
  json: DocumentIdsSchema,
})

export const postDocumentsQueryQueryTypeHandler = defineHandler({
  param: v.object({ query_type: v.string() }),
  json: AggregationPipelinePostSchema,
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
})

export const deleteDocumentsDocumentIdHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  query: v.partial(v.object({ how: v.picklist(['FULL', 'SOURCE_FILES']) })),
})

export const postDocumentsDocumentIdCompareVersionsHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  json: VersionCompareSchema,
})

export const getDocumentsDocumentIdCustomOutputHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
})

export const postDocumentsDocumentIdFeedbackHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  json: VersionPostSchema,
})

export const getDocumentsDocumentIdLastVersionHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  query: v.object({
    name: v.optional(v.string()),
    source: v.optional(v.string()),
    is_evaluated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getDocumentsDocumentIdOriginalFileHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
})

export const getDocumentsDocumentIdPagePageRangeHandler = defineHandler({
  param: v.object({ page_range: v.string(), document_id: v.string() }),
})

export const getDocumentsDocumentIdPageThumbnailPageRangeHandler = defineHandler({
  param: v.object({ document_id: v.string(), page_range: v.string() }),
})

export const postDocumentsDocumentIdProcessTableAnnotationHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  json: TableAnnotationPostSchema,
})

export const postDocumentsDocumentIdReprocessHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  query: v.object({
    name: v.optional(v.string(), 'reprocessed'),
    reviewer: v.optional(v.picklist(['Human', 'Machine']), 'Machine'),
  }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: DocumentModelGetSchema,
})

export const getDocumentsDocumentIdReversePageRangeHandler = defineHandler({
  param: v.object({ page_range: v.string(), document_id: v.string() }),
})

export const postDocumentsDocumentIdStatusDataHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: StatusDataPostSchema,
  response: DocumentModelGetSchema,
})

export const getDocumentsDocumentIdTextHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
})

export const getDocumentsDocumentIdWorkflowHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: WorkflowModelSchema,
})

export const postDocumentsInboxIdHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  form: v.object({
    experimental: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Use the experimental processing workflow'),
      ),
    ),
    file: v.pipe(v.file(), v.description('File to process')),
    key_value_flag: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('If true the result will only contains mapping of prediction = value'),
    ),
    sync: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description('Flag enable sync or async processing'),
    ),
  }),
})

export const patchDocumentsInboxIdCopyInboxHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  json: DocumentIdsSchema,
})

export const patchDocumentsInboxIdMoveInboxHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  json: DocumentIdsSchema,
})

export const getFormatsHandler = defineHandler({})

export const postFormatsHandler = defineHandler({ json: FormatModelPostSchema })

export const getFormatsDocumentTypesHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: DocumentTypeModelGetSchema,
})

export const getFormatsFormatIdHandler = defineHandler({
  param: v.object({ format_id: v.string() }),
})

export const deleteFormatsFormatIdHandler = defineHandler({
  param: v.object({ format_id: v.string() }),
})

export const patchFormatsFormatIdHandler = defineHandler({
  param: v.object({ format_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: FormatModelPatchSchema,
  response: FormatModelGetSchema,
})

export const getFormatsScopeTagFieldsHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: TagFieldModelGetSchema,
})

export const getInboxesHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(InboxModelGetSchema),
})

export const postInboxesHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: InboxModelPostSchema,
  response: InboxModelGetSchema,
})

export const getInboxesInboxIdHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: InboxModelGetSchema,
})

export const deleteInboxesInboxIdHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
})

export const patchInboxesInboxIdHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: InboxModelPatchSchema,
  response: InboxModelGetSchema,
})

export const getInboxesInboxIdDocumentVersionsHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
})

export const getInboxesInboxIdDocumentsHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(DocumentModelGetSchema),
})

export const deleteInboxesInboxIdDocumentsHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  query: v.object({
    how: v.optional(v.picklist(['FULL', 'SOURCE_FILES']), 'FULL'),
    what: v.optional(v.picklist(['ALL', 'DONE']), 'ALL'),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
})

export const getInboxesInboxIdPaginatedHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    start_receive_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_receive_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    order_by: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(DocumentModelPaginatedSchema),
})

export const postInboxesInboxIdReprocessHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  query: v.object({
    name: v.optional(v.string(), 'predicted'),
    reviewer: v.optional(v.picklist(['Human', 'Machine']), 'Machine'),
  }),
  form: v.partial(
    v.object({
      hints: v.pipe(
        v.string(),
        v.description(
          'Additional hints as a dictionary. Example: {"VAT_number":{"blacklist":"XXXX.XXX.XXX", "whitelist": ["YYYY.YYY.YYY", "ZZZZ.ZZZ.ZZZ"]}}',
        ),
      ),
    }),
  ),
})

export const getIntegrationsIndexHandler = defineHandler({})

export const postIntegrationsIndexHandler = defineHandler({ json: IntegrationModelGetSchema })

export const getIntegrationsIntegrationIdHandler = defineHandler({
  param: v.object({ integration_id: v.string() }),
})

export const deleteIntegrationsIntegrationIdHandler = defineHandler({
  param: v.object({ integration_id: v.string() }),
})

export const patchIntegrationsIntegrationIdHandler = defineHandler({
  param: v.object({ integration_id: v.string() }),
  json: IntegrationModelGetSchema,
})

export const getIntegrationsIntegrationIdActivateHandler = defineHandler({
  param: v.object({ integration_id: v.string() }),
  query: v.object({ secret: v.string() }),
})

export const getPredictorSettingsHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(PredictorModelGetSchema),
})

export const getPredictorSettingsScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: PredictorModelGetSchema,
})

export const deletePredictorSettingsScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
})

export const patchPredictorSettingsScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: PredictorSettingModelSchema,
  response: PredictorModelGetSchema,
})

export const getProjectsHandler = defineHandler({})

export const postProjectsHandler = defineHandler({ json: ProjectModelPostSchema })

export const getProjectsProjectIdHandler = defineHandler({
  param: v.object({ project_id: v.string() }),
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: v.object({ project_id: v.string() }),
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: v.object({ project_id: v.string() }),
  json: ProjectModelPatchSchema,
})

export const getReportsHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(ReportModelGetSchema),
})

export const postReportsHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: ReportModelPostSchema,
  response: ReportModelGetSchema,
})

export const postReportsGenerateHandler = defineHandler({ json: ReportModelFullGenerateSchema })

export const getReportsReportIdHandler = defineHandler({
  param: v.object({ report_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: ReportModelGetSchema,
})

export const deleteReportsReportIdHandler = defineHandler({
  param: v.object({ report_id: v.string() }),
})

export const patchReportsReportIdHandler = defineHandler({
  param: v.object({ report_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: ReportModelPostSchema,
  response: ReportModelPostSchema,
})

export const postReportsReportIdGenerateHandler = defineHandler({
  param: v.object({ report_id: v.string() }),
  query: v.object({
    delivery_method: v.picklist(['download', 'email']),
    email: v.optional(v.string()),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
})

export const getRolesHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(RoleModelGetSchema),
})

export const postRolesHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: RoleModelPostSchema,
  response: RoleModelGetSchema,
})

export const getRolesRoleIdHandler = defineHandler({
  param: v.object({ role_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: RoleModelGetSchema,
})

export const deleteRolesRoleIdHandler = defineHandler({ param: v.object({ role_id: v.string() }) })

export const patchRolesRoleIdHandler = defineHandler({
  param: v.object({ role_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: RoleModelPatchSchema,
  response: RoleModelGetSchema,
})

export const getRuleConfigHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(RuleConfigModelGetSchema),
})

export const postRuleConfigRuleEntityIndexHandler = defineHandler({ json: DictionarySchema })

export const postRuleConfigRuleEntityDocumentIdHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  json: DictionarySchema,
})

export const postRuleConfigWhereToSearchDocumentIdHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  json: DictionarySchema,
})

export const getRuleConfigScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: RuleConfigModelGetSchema,
})

export const deleteRuleConfigScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
})

export const patchRuleConfigScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: RuleConfigModelSchema,
  response: RuleConfigModelGetSchema,
})

export const getSamplingSettingsHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(SamplingModelGetSchema),
})

export const getSamplingSettingsScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: SamplingModelGetSchema,
})

export const deleteSamplingSettingsScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
})

export const patchSamplingSettingsScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: SamplingModelPatchSchema,
  response: SamplingModelGetSchema,
})

export const getSettingsDashboardHandler = defineHandler({
  query: v.object({
    scope: v.optional(v.string()),
    full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: DashboardSettingsModelGetSchema,
})

export const patchSettingsDashboardHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: DashboardSettingsModelPatchSchema,
  response: DashboardSettingsModelGetSchema,
})

export const getSettingsReviewHandler = defineHandler({
  query: v.object({
    scope: v.optional(v.string()),
    full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: ReviewSettingsModelGetSchema,
})

export const patchSettingsReviewHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: ReviewSettingsModelPatchSchema,
  response: ReviewSettingsModelGetSchema,
})

export const getSsoConfigHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: SsoConfigModelGetSchema,
})

export const postSsoConfigHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: SsoConfigModelSchema,
})

export const deleteSsoConfigSsoConfigIdHandler = defineHandler({
  param: v.object({ sso_config_id: v.string() }),
})

export const postSsoLoginHandler = defineHandler({ json: SsoModelSchema })

export const getStatsUsageHandler = defineHandler({
  query: v.object({
    inbox_id: v.optional(v.string()),
    start_date: v.optional(v.string(), '2023-01-31T13:36:39'),
    end_date: v.optional(v.string(), '2023-03-02T13:36:39'),
    excel_output: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getStatsInboxIdHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  query: v.partial(
    v.object({
      field_name: v.string(),
      start_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      version_name: v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/)),
    }),
  ),
})

export const getStatsInboxIdAutomationBlockersHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  query: v.object({
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-02-02T13:36:39.252495',
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-03-02T13:36:39.252527',
    ),
    version_name: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/)), 'predicted'),
    include_detail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postStatsInboxIdBlueDotsHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  form: v.object({
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-03-02T13:36:39.250962',
    ),
    fields_to_exclude: v.pipe(v.optional(v.string(), ''), v.description('gross_amount,due_date')),
    level: v.pipe(v.optional(v.string(), 'file'), v.description('possible values: file, field')),
    option_level_fields: v.pipe(v.optional(v.string(), ''), v.description('invoice,receipt')),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-02-02T13:36:39.250933',
    ),
    version_name: v.pipe(
      v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/)), 'submitted'),
      v.description('provide the version name to evaluate'),
    ),
  }),
})

export const getStatsInboxIdEvaluatedVersionsHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  query: v.object({
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-02-02T13:36:39.251355',
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-03-02T13:36:39.251385',
    ),
    filter_versions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    last_one_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    version_name: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
  }),
})

export const getStatsInboxIdProcessingHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  query: v.object({
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-02-02T13:36:39.251761',
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-03-02T13:36:39.251794',
    ),
    group_by: v.optional(v.string(), 'pages'),
  }),
})

export const getStatsInboxIdVolumeHandler = defineHandler({
  param: v.object({ inbox_id: v.string() }),
  query: v.object({
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-02-02T13:36:39.252098',
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-03-02T13:36:39.252127',
    ),
    status: v.optional(v.string(), 'to_review'),
    user: v.optional(v.string()),
  }),
})

export const getStatsScopeAccuracyHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  query: v.object({
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-02-02T13:36:39.250494',
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-03-02T13:36:39.250527',
    ),
    stp_files_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    stp_fields_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    version_name: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
    filter_by: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
  }),
})

export const getStatsScopeStpHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  query: v.object({
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-02-02T13:36:39.250021',
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      '2023-03-02T13:36:39.250091',
    ),
    version_name: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/)), 'predicted'),
    filter_by: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
  }),
})

export const getStyleCustomCssHandler = defineHandler({})

export const postStyleCustomCssHandler = defineHandler({
  form: v.object({ file: v.pipe(v.file(), v.description('File to handle')) }),
})

export const getStyleLogoPngHandler = defineHandler({})

export const postStyleLogoPngHandler = defineHandler({
  form: v.object({ file: v.pipe(v.file(), v.description('File to handle')) }),
})

export const deleteTenantHandler = defineHandler({})

export const patchTenantActivateHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: TenantModelPatchSchema,
  response: TenantModelGetSchema,
})

export const getThresholdSettingsHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(SettingThresholdModelGetSchema),
})

export const getThresholdSettingsScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  query: v.object({
    default: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: SettingThresholdModelGetSchema,
})

export const deleteThresholdSettingsScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
})

export const patchThresholdSettingsScopeHandler = defineHandler({
  param: v.object({ scope: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: SettingThresholdModelPatchSchema,
  response: SettingThresholdModelGetSchema,
})

export const getUsersHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: v.array(UserModelGetSchema),
})

export const postUsersHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: UserModelPostSchema,
  response: UserModelGetSchema,
})

export const getUsersMeHandler = defineHandler({
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: UserModelGetSchema,
})

export const postUsersMeChangePasswordHandler = defineHandler({
  json: ChangePasswordModelPostSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  response: UserModelGetSchema,
})

export const deleteUsersUserIdHandler = defineHandler({ param: v.object({ user_id: v.string() }) })

export const patchUsersUserIdHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  header: v.partial(v.object({ 'x-fields': v.string() })),
  json: UserModelPatchSchema,
  response: UserModelGetSchema,
})
