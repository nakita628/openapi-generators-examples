import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const TokenRoleModelSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TokenRoleModel' }),
)

export type TokenRoleModel = v.InferOutput<typeof TokenRoleModelSchema>

export const APIKeyModelSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'APIKeyModel' }),
)

export type APIKeyModel = v.InferOutput<typeof APIKeyModelSchema>

export const APIKeyRequestSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'APIKeyRequest' }),
)

export type APIKeyRequest = v.InferOutput<typeof APIKeyRequestSchema>

export const FilterOIdModelDocSchema = v.pipe(
  v.partial(
    v.object({
      $oid: v.pipe(
        v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
        v.description('Document ID'),
        v.metadata({ examples: ['abcdef123456789abcdef123'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Filter_OId_Model_Doc' }),
)

export type FilterOIdModelDoc = v.InferOutput<typeof FilterOIdModelDocSchema>

export const FilterOIdModelSchema = v.pipe(
  v.partial(
    v.object({
      $oid: v.pipe(
        v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
        v.description('Inbox ID'),
        v.metadata({ examples: ['abcdef123456789abcdef123'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Filter_OId_Model' }),
)

export type FilterOIdModel = v.InferOutput<typeof FilterOIdModelSchema>

export const FilterOIdListModelSchema = v.pipe(
  v.partial(v.object({ $in: v.array(FilterOIdModelSchema) })),
  v.metadata({ ref: 'Filter_OId_List_Model' }),
)

export type FilterOIdListModel = v.InferOutput<typeof FilterOIdListModelSchema>

export const FilterTimingsFieldModelSchema = v.pipe(
  v.partial(v.object({ timeFrom: v.string(), timeTo: v.string() })),
  v.metadata({ ref: 'Filter_Timings_Field_Model' }),
)

export type FilterTimingsFieldModel = v.InferOutput<typeof FilterTimingsFieldModelSchema>

export const FilterTimeModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Filter_Time_Model' }),
)

export type FilterTimeModel = v.InferOutput<typeof FilterTimeModelSchema>

export const FilterTimingsModelSchema = v.pipe(
  v.partial(
    v.object({
      done_time: FilterTimeModelSchema,
      feedback_time: FilterTimeModelSchema,
      receive_time: FilterTimeModelSchema,
      review_start_time: FilterTimeModelSchema,
      start_time: FilterTimeModelSchema,
    }),
  ),
  v.metadata({ ref: 'Filter_Timings_Model' }),
)

export type FilterTimingsModel = v.InferOutput<typeof FilterTimingsModelSchema>

export const FilterModelSchema = v.pipe(
  v.partial(
    v.object({
      _id: FilterOIdModelDocSchema,
      inbox: FilterOIdListModelSchema,
      timing_fields: FilterTimingsFieldModelSchema,
      timings: FilterTimingsModelSchema,
    }),
  ),
  v.metadata({ ref: 'FilterModel' }),
)

export type FilterModel = v.InferOutput<typeof FilterModelSchema>

export const AggregationPipelinePostSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AggregationPipelinePost' }),
)

export type AggregationPipelinePost = v.InferOutput<typeof AggregationPipelinePostSchema>

export const AnnotationOptionsSchema = v.pipe(
  v.object({ add_text: v.optional(v.boolean(), false), include: v.optional(v.boolean(), false) }),
  v.metadata({ ref: 'AnnotationOptions' }),
)

export type AnnotationOptions = v.InferOutput<typeof AnnotationOptionsSchema>

export const AuthModelSchema = v.pipe(
  v.object({
    password: v.pipe(v.string(), v.description('the user password')),
    username: v.pipe(v.string(), v.description('the user username')),
  }),
  v.metadata({ ref: 'AuthModel' }),
)

export type AuthModel = v.InferOutput<typeof AuthModelSchema>

export const ChangePasswordModelPostSchema = v.pipe(
  v.partial(
    v.object({
      new_password: v.pipe(v.string(), v.description("the new user's password")),
      old_password: v.pipe(v.string(), v.description("the old user's password")),
    }),
  ),
  v.metadata({ ref: 'ChangePasswordModelPost' }),
)

export type ChangePasswordModelPost = v.InferOutput<typeof ChangePasswordModelPostSchema>

export const SequenceColumnsAtomModelSchema = v.pipe(
  v.partial(v.object({ checked: v.boolean(), field: v.string(), label: v.string() })),
  v.metadata({ ref: 'SequenceColumnsAtomModel' }),
)

export type SequenceColumnsAtomModel = v.InferOutput<typeof SequenceColumnsAtomModelSchema>

export const ColumnsHeadersSchema = v.pipe(
  v.partial(
    v.object({
      columns_headers: v.array(SequenceColumnsAtomModelSchema),
      inline_headers: v.array(SequenceColumnsAtomModelSchema),
    }),
  ),
  v.metadata({ ref: 'ColumnsHeaders' }),
)

export type ColumnsHeaders = v.InferOutput<typeof ColumnsHeadersSchema>

export const RoutingAtomSchema = v.pipe(
  v.partial(v.object({ and_conditions: v.object({}), target: v.string() })),
  v.metadata({ ref: 'RoutingAtom' }),
)

export type RoutingAtom = v.InferOutput<typeof RoutingAtomSchema>

export const ConnectionModelPostSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConnectionModelPost' }),
)

export type ConnectionModelPost = v.InferOutput<typeof ConnectionModelPostSchema>

export const ConnectionModelGetSchema = v.pipe(
  v.intersect([ConnectionModelPostSchema, v.object({ id: v.string() })]),
  v.metadata({ ref: 'ConnectionModelGet' }),
)

export type ConnectionModelGet = v.InferOutput<typeof ConnectionModelGetSchema>

export const CustomAtomSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'CustomAtom' }))

export type CustomAtom = v.InferOutput<typeof CustomAtomSchema>

export const ExcelAtomSchema = v.pipe(
  v.object({
    add_automation_blockers: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
    add_confidence: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
    add_text: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
    enable_key_value: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    multiple_value_separator: v.optional(
      v.pipe(v.pipe(v.string(), v.codePoints(1)), v.metadata({ examples: [';'] })),
    ),
  }),
  v.metadata({ ref: 'ExcelAtom' }),
)

export type ExcelAtom = v.InferOutput<typeof ExcelAtomSchema>

export const FilterAtomSchema = v.pipe(
  v.object({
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
    type: v.pipe(
      v.picklist(['project', 'inbox', 'document']),
      v.metadata({ examples: ['project'] }),
    ),
  }),
  v.metadata({ ref: 'FilterAtom' }),
)

export type FilterAtom = v.InferOutput<typeof FilterAtomSchema>

export const CustomOutputPostSchema = v.pipe(
  v.partial(
    v.object({ custom: CustomAtomSchema, excel: ExcelAtomSchema, filter: FilterAtomSchema }),
  ),
  v.metadata({ ref: 'CustomOutputPost' }),
)

export type CustomOutputPost = v.InferOutput<typeof CustomOutputPostSchema>

export const DashboardSettingsModelGetSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DashboardSettingsModelGet' }),
)

export type DashboardSettingsModelGet = v.InferOutput<typeof DashboardSettingsModelGetSchema>

export const DashboardSettingsModelPatchSchema = v.pipe(
  v.partial(v.object({ scope: v.string(), settings: DashboardSettingsModelGetSchema })),
  v.metadata({ ref: 'DashboardSettingsModelPatch' }),
)

export type DashboardSettingsModelPatch = v.InferOutput<typeof DashboardSettingsModelPatchSchema>

export const DataRetentionAtomModelSchema = v.pipe(
  v.object({
    age: v.pipe(v.optional(v.pipe(v.number(), v.integer()), -1), v.metadata({ examples: [30] })),
    how: v.pipe(
      v.optional(v.picklist(['FULL', 'SOURCE_FILES']), 'FULL'),
      v.metadata({ examples: ['FULL'] }),
    ),
    what: v.pipe(v.optional(v.picklist(['ALL', 'DONE']), 'ALL'), v.metadata({ examples: ['ALL'] })),
  }),
  v.metadata({ ref: 'DataRetentionAtomModel' }),
)

export type DataRetentionAtomModel = v.InferOutput<typeof DataRetentionAtomModelSchema>

export const ScopeModelSchema = v.pipe(
  v.partial(v.object({ id: v.string(), level: v.string() })),
  v.metadata({ ref: 'ScopeModel' }),
)

export type ScopeModel = v.InferOutput<typeof ScopeModelSchema>

export const DataRetentionModelSchema = v.pipe(
  v.partial(v.object({ scope: ScopeModelSchema, settings: v.array(DataRetentionAtomModelSchema) })),
  v.metadata({ ref: 'DataRetentionModel' }),
)

export type DataRetentionModel = v.InferOutput<typeof DataRetentionModelSchema>

export const DataRetentionModelPatchSchema = v.pipe(
  v.partial(v.object({ settings: v.array(DataRetentionAtomModelSchema) })),
  v.metadata({ ref: 'DataRetentionModelPatch' }),
)

export type DataRetentionModelPatch = v.InferOutput<typeof DataRetentionModelPatchSchema>

export const DocumentIdsSchema = v.pipe(
  v.partial(
    v.object({
      document_ids: v.array(
        v.pipe(v.string(), v.metadata({ examples: ['abcdef123456789abcdef123'] })),
      ),
    }),
  ),
  v.metadata({ ref: 'DocumentIds' }),
)

export type DocumentIds = v.InferOutput<typeof DocumentIdsSchema>

export const StateModelGetSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StateModelGet' }),
)

export type StateModelGet = v.InferOutput<typeof StateModelGetSchema>

export const FileModelGetSchema = v.pipe(
  v.partial(
    v.object({
      embedded_attachment: v.boolean(),
      filehash: v.string(),
      filename: v.string(),
      leaf: v.boolean(),
      page: v.pipe(v.number(), v.integer()),
      page_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'FileModelGet' }),
)

export type FileModelGet = v.InferOutput<typeof FileModelGetSchema>

export const StatusDataModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StatusDataModel' }),
)

export type StatusDataModel = v.InferOutput<typeof StatusDataModelSchema>

export const TimingsModelGetSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TimingsModelGet' }),
)

export type TimingsModelGet = v.InferOutput<typeof TimingsModelGetSchema>

export const DocumentModelGetSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DocumentModelGet' }),
)

export type DocumentModelGet = v.InferOutput<typeof DocumentModelGetSchema>

export const DocumentModelPaginatedSchema = v.pipe(
  v.partial(
    v.object({
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page number')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      results: v.array(DocumentModelGetSchema),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of results')),
    }),
  ),
  v.metadata({ ref: 'DocumentModelPaginated' }),
)

export type DocumentModelPaginated = v.InferOutput<typeof DocumentModelPaginatedSchema>

export const DocumentTypeModelSchema = v.pipe(
  v.object({ display_name: v.optional(v.string()), field_name: v.string() }),
  v.metadata({ ref: 'DocumentTypeModel' }),
)

export type DocumentTypeModel = v.InferOutput<typeof DocumentTypeModelSchema>

export const DocumentTypeModelGetSchema = v.pipe(
  v.partial(v.object({ document_types: v.array(DocumentTypeModelSchema) })),
  v.metadata({ ref: 'DocumentTypeModelGet' }),
)

export type DocumentTypeModelGet = v.InferOutput<typeof DocumentTypeModelGetSchema>

export const EnrichmentModelPostSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'EnrichmentModelPost' }),
)

export type EnrichmentModelPost = v.InferOutput<typeof EnrichmentModelPostSchema>

export const EvaluationAtomSchema = v.pipe(
  v.object({
    gold: v.string(),
    text: v.string(),
    textual_coord: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(6)),
    visual_coord: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(6))),
  }),
  v.metadata({ ref: 'EvaluationAtom' }),
)

export type EvaluationAtom = v.InferOutput<typeof EvaluationAtomSchema>

export const EvaluationsOptionsSchema = v.pipe(
  v.object({ additional_column: v.optional(v.string()), include: v.optional(v.boolean(), false) }),
  v.metadata({ ref: 'EvaluationsOptions' }),
)

export type EvaluationsOptions = v.InferOutput<typeof EvaluationsOptionsSchema>

export const ExtraModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ExtraModel' }),
)

export type ExtraModel = v.InferOutput<typeof ExtraModelSchema>

export const SpanDictModelSchema = v.pipe(
  v.partial(v.object({ '*': v.record(v.string(), v.string()) })),
  v.metadata({ ref: 'SpanDictModel' }),
)

export type SpanDictModel = v.InferOutput<typeof SpanDictModelSchema>

export const FieldSettingsModelSchema = v.pipe(
  v.partial(
    v.object({
      default_value: v.string(),
      expected_pattern: v.string(),
      nested_field_patterns: SpanDictModelSchema,
      override_default_patterns: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'FieldSettingsModel' }),
)

export type FieldSettingsModel = v.InferOutput<typeof FieldSettingsModelSchema>

export const FieldSettingsDictModelSchema = v.pipe(
  v.partial(v.object({ '*': v.record(v.string(), FieldSettingsModelSchema) })),
  v.metadata({ ref: 'FieldSettingsDictModel' }),
)

export type FieldSettingsDictModel = v.InferOutput<typeof FieldSettingsDictModelSchema>

export const FieldsInMetadataSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.array(v.string()),
      lines: v.array(v.string()),
      meta_information: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'FieldsInMetadata' }),
)

export type FieldsInMetadata = v.InferOutput<typeof FieldsInMetadataSchema>

export const OptionModelSchema = v.pipe(
  v.object({ active: v.boolean(), display_name: v.optional(v.string()), name: v.string() }),
  v.metadata({ ref: 'OptionModel' }),
)

export type OptionModel = v.InferOutput<typeof OptionModelSchema>

export const LabelModelSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'LabelModel' }),
)

export type LabelModel = v.InferOutput<typeof LabelModelSchema>

export const SectionModelSchema = v.pipe(
  v.object({ name: v.string(), page: v.pipe(v.number(), v.integer()) }),
  v.metadata({ ref: 'SectionModel' }),
)

export type SectionModel = v.InferOutput<typeof SectionModelSchema>

export const TableModelSchema = v.pipe(
  v.object({
    collapsed: v.optional(v.boolean()),
    columns: v.optional(v.array(LabelModelSchema)),
    contains_line_items: v.optional(v.boolean()),
    initialized: v.optional(v.boolean()),
    label: v.optional(v.string()),
    scope: v.pipe(
      v.optional(v.picklist(['document', 'page', 'section']), 'section'),
      v.metadata({ examples: ['section'] }),
    ),
  }),
  v.metadata({ ref: 'TableModel' }),
)

export type TableModel = v.InferOutput<typeof TableModelSchema>

export const FormatModelGetSchema = v.pipe(
  v.object({
    document_types: v.optional(v.array(DocumentTypeModelSchema)),
    id: v.string(),
    labels: v.optional(v.array(LabelModelSchema)),
    name: v.optional(v.string()),
    separators: v.optional(v.array(SectionModelSchema), []),
    table_types: v.optional(v.array(TableModelSchema)),
  }),
  v.metadata({ ref: 'FormatModelGet' }),
)

export type FormatModelGet = v.InferOutput<typeof FormatModelGetSchema>

export const FormatModelPatchSchema = v.pipe(
  v.object({
    display_name: v.optional(v.string()),
    document_types: v.optional(v.array(DocumentTypeModelSchema)),
    labels: v.optional(v.array(LabelModelSchema)),
    name: v.optional(v.string()),
    separators: v.optional(v.array(SectionModelSchema), []),
    table_types: v.optional(v.array(TableModelSchema)),
  }),
  v.metadata({ ref: 'FormatModelPatch' }),
)

export type FormatModelPatch = v.InferOutput<typeof FormatModelPatchSchema>

export const FormatModelPostSchema = v.pipe(
  v.object({
    display_name: v.optional(v.string()),
    document_types: v.optional(v.array(DocumentTypeModelSchema)),
    labels: v.array(LabelModelSchema),
    name: v.string(),
    separators: v.optional(v.array(SectionModelSchema), []),
    table_types: v.optional(v.array(TableModelSchema)),
  }),
  v.metadata({ ref: 'FormatModelPost' }),
)

export type FormatModelPost = v.InferOutput<typeof FormatModelPostSchema>

export const InboxModelPostSchema = v.pipe(
  v.object({
    name: v.string(),
    project: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  }),
  v.metadata({ ref: 'InboxModelPost' }),
)

export type InboxModelPost = v.InferOutput<typeof InboxModelPostSchema>

export const InboxModelGetSchema = v.pipe(
  v.intersect([InboxModelPostSchema, v.object({ id: v.string() })]),
  v.metadata({ ref: 'InboxModelGet' }),
)

export type InboxModelGet = v.InferOutput<typeof InboxModelGetSchema>

export const InboxModelPatchSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      project: v.pipe(
        v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
        v.metadata({ examples: ['abcdef123456789abcdef123'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'InboxModelPatch' }),
)

export type InboxModelPatch = v.InferOutput<typeof InboxModelPatchSchema>

export const IntegrationModelGetSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IntegrationModelGet' }),
)

export type IntegrationModelGet = v.InferOutput<typeof IntegrationModelGetSchema>

export const KeyValyePairSettingsModelSchema = v.pipe(
  v.partial(
    v.object({
      classification_cutoff: v.pipe(v.number(), v.integer()),
      rule_config: v.object({}),
      splitting_cutoff: v.pipe(v.number(), v.integer()),
      uer_pre_config: v.object({}),
    }),
  ),
  v.metadata({ ref: 'KeyValyePairSettingsModel' }),
)

export type KeyValyePairSettingsModel = v.InferOutput<typeof KeyValyePairSettingsModelSchema>

export const MetadataOptionsSchema = v.pipe(
  v.object({
    columns: v.optional(v.array(v.string())),
    fields: v.optional(FieldsInMetadataSchema),
    include: v.optional(v.boolean(), false),
    rename: v.optional(v.object({})),
  }),
  v.metadata({ ref: 'MetadataOptions' }),
)

export type MetadataOptions = v.InferOutput<typeof MetadataOptionsSchema>

export const PermissionsModelSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PermissionsModel' }),
)

export type PermissionsModel = v.InferOutput<typeof PermissionsModelSchema>

export const TableExtractionSettingsModelSchema = v.pipe(
  v.partial(v.object({ field_settings: FieldSettingsDictModelSchema })),
  v.metadata({ ref: 'TableExtractionSettingsModel' }),
)

export type TableExtractionSettingsModel = v.InferOutput<typeof TableExtractionSettingsModelSchema>

export const PredictorSettingModelSchema = v.pipe(
  v.partial(
    v.object({
      blacklist: v.object({}),
      expected_values: v.object({}),
      fallback: v.object({}),
      key_value_pairs: KeyValyePairSettingsModelSchema,
      table_extraction_settings: TableExtractionSettingsModelSchema,
      whitelist: v.object({}),
    }),
  ),
  v.metadata({ ref: 'PredictorSettingModel' }),
)

export type PredictorSettingModel = v.InferOutput<typeof PredictorSettingModelSchema>

export const PredictorModelGetSchema = v.pipe(
  v.intersect([PredictorSettingModelSchema, v.object({ scope: v.string() })]),
  v.metadata({ ref: 'PredictorModelGet' }),
)

export type PredictorModelGet = v.InferOutput<typeof PredictorModelGetSchema>

export const ProjectModelPatchSchema = v.pipe(
  v.partial(
    v.object({
      default_document_type: v.pipe(v.string(), v.description('This format is chosen as fallback')),
      default_format: v.pipe(v.string(), v.description('This format is chosen as fallback')),
      formats: v.pipe(v.array(v.pipe(v.string(), v.description('format IDs'))), v.minLength(1)),
      name: v.string(),
      split_into_sections: v.boolean(),
      sub_page_splitting: v.boolean(),
      timeout: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
    }),
  ),
  v.metadata({ ref: 'ProjectModelPatch' }),
)

export type ProjectModelPatch = v.InferOutput<typeof ProjectModelPatchSchema>

export const ProjectModelPostSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ProjectModelPost' }),
)

export type ProjectModelPost = v.InferOutput<typeof ProjectModelPostSchema>

export const SimpleIncludeSchema = v.pipe(
  v.object({ include: v.optional(v.boolean(), false) }),
  v.metadata({ ref: 'SimpleInclude' }),
)

export type SimpleInclude = v.InferOutput<typeof SimpleIncludeSchema>

export const ReportModelPostSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ReportModelPost' }),
)

export type ReportModelPost = v.InferOutput<typeof ReportModelPostSchema>

export const ReportModelFullGenerateSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'ReportModelFullGenerate' }),
)

export type ReportModelFullGenerate = v.InferOutput<typeof ReportModelFullGenerateSchema>

export const ReportModelGetSchema = v.pipe(
  v.intersect([ReportModelPostSchema, v.object({ id: v.string() })]),
  v.metadata({ ref: 'ReportModelGet' }),
)

export type ReportModelGet = v.InferOutput<typeof ReportModelGetSchema>

export const ResetPasswordModelPostSchema = v.pipe(
  v.partial(
    v.object({
      new_password: v.pipe(v.string(), v.description("the new user's password")),
      token: v.pipe(v.string(), v.description('the token to reset the password')),
      user_name: v.pipe(v.string(), v.description('the username')),
    }),
  ),
  v.metadata({ ref: 'ResetPasswordModelPost' }),
)

export type ResetPasswordModelPost = v.InferOutput<typeof ResetPasswordModelPostSchema>

export const ReviewSettingsModelGetSchema = v.pipe(
  v.partial(
    v.object({
      default_zoom: v.object({}),
      first_toolbar: v.object({}),
      lock_expiry: v.object({}),
      review_options: v.object({}),
      second_toolbar: v.object({}),
    }),
  ),
  v.metadata({ ref: 'ReviewSettingsModelGet' }),
)

export type ReviewSettingsModelGet = v.InferOutput<typeof ReviewSettingsModelGetSchema>

export const ReviewSettingsModelPatchSchema = v.pipe(
  v.partial(v.object({ scope: v.string(), settings: ReviewSettingsModelGetSchema })),
  v.metadata({ ref: 'ReviewSettingsModelPatch' }),
)

export type ReviewSettingsModelPatch = v.InferOutput<typeof ReviewSettingsModelPatchSchema>

export const RoleModelPostSchema = v.pipe(
  v.object({ name: v.string(), permissions: PermissionsModelSchema }),
  v.metadata({ ref: 'RoleModelPost' }),
)

export type RoleModelPost = v.InferOutput<typeof RoleModelPostSchema>

export const RoleModelGetSchema = v.pipe(
  v.intersect([RoleModelPostSchema, v.object({ id: v.string() })]),
  v.metadata({ ref: 'RoleModelGet' }),
)

export type RoleModelGet = v.InferOutput<typeof RoleModelGetSchema>

export const RoleModelPatchSchema = v.pipe(
  v.partial(v.object({ name: v.string(), permissions: PermissionsModelSchema })),
  v.metadata({ ref: 'RoleModelPatch' }),
)

export type RoleModelPatch = v.InferOutput<typeof RoleModelPatchSchema>

export const RuleConfigModelSchema = v.pipe(
  v.partial(v.object({ rule_config: v.object({}) })),
  v.metadata({ ref: 'RuleConfigModel' }),
)

export type RuleConfigModel = v.InferOutput<typeof RuleConfigModelSchema>

export const RuleConfigModelGetSchema = v.pipe(
  v.intersect([RuleConfigModelSchema, v.object({ scope: v.string() })]),
  v.metadata({ ref: 'RuleConfigModelGet' }),
)

export type RuleConfigModelGet = v.InferOutput<typeof RuleConfigModelGetSchema>

export const SamplingModelPatchSchema = v.pipe(
  v.partial(
    v.object({
      auto_reject_FFR: v.pipe(v.number(), v.integer()),
      auto_submit_FFR: v.pipe(v.number(), v.integer()),
      second_pass_FFR: v.pipe(v.number(), v.integer()),
      second_pass_STP: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'SamplingModelPatch' }),
)

export type SamplingModelPatch = v.InferOutput<typeof SamplingModelPatchSchema>

export const SamplingModelGetSchema = v.pipe(
  v.intersect([SamplingModelPatchSchema, v.object({ scope: v.string() })]),
  v.metadata({ ref: 'SamplingModelGet' }),
)

export type SamplingModelGet = v.InferOutput<typeof SamplingModelGetSchema>

export const SectionAtomSchema = v.pipe(
  v.object({
    confidence: v.optional(v.pipe(v.number(), v.integer())),
    document_type: v.optional(v.string()),
    format: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
        v.metadata({ examples: ['abcdef123456789abcdef123'] }),
      ),
    ),
    page: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'SectionAtom' }),
)

export type SectionAtom = v.InferOutput<typeof SectionAtomSchema>

export const ThresholdModelSchema = v.pipe(
  v.partial(v.object({ annotations: v.object({}), lines: v.object({}), sections: v.object({}) })),
  v.metadata({ ref: 'ThresholdModel' }),
)

export type ThresholdModel = v.InferOutput<typeof ThresholdModelSchema>

export const SettingThresholdModelPatchSchema = v.pipe(
  v.partial(v.object({ thresholds: ThresholdModelSchema })),
  v.metadata({ ref: 'SettingThresholdModelPatch' }),
)

export type SettingThresholdModelPatch = v.InferOutput<typeof SettingThresholdModelPatchSchema>

export const SettingThresholdModelGetSchema = v.pipe(
  v.intersect([SettingThresholdModelPatchSchema, v.object({ scope: v.optional(v.string(), '') })]),
  v.metadata({ ref: 'SettingThresholdModelGet' }),
)

export type SettingThresholdModelGet = v.InferOutput<typeof SettingThresholdModelGetSchema>

export const SsoConfigModelSchema = v.pipe(
  v.object({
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
          examples: [
            'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2',
          ],
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'SsoConfigModel' }),
)

export type SsoConfigModel = v.InferOutput<typeof SsoConfigModelSchema>

export const SsoConfigModelGetSchema = v.pipe(
  v.object({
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
          examples: [
            'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2',
          ],
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'SsoConfigModelGet' }),
)

export type SsoConfigModelGet = v.InferOutput<typeof SsoConfigModelGetSchema>

export const SsoModelSchema = v.pipe(
  v.partial(
    v.object({
      token: v.pipe(v.string(), v.description('the access token (JWT for oauth or SAML response)')),
      type: v.pipe(
        v.picklist(['oauth', 'saml']),
        v.description('the type of SSO token'),
        v.metadata({ examples: ['oauth'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'SsoModel' }),
)

export type SsoModel = v.InferOutput<typeof SsoModelSchema>

export const StatusDataPostSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StatusDataPost' }),
)

export type StatusDataPost = v.InferOutput<typeof StatusDataPostSchema>

export const ColumnBoundSchema = v.pipe(
  v.partial(
    v.object({
      field_name: v.string(),
      x_bounds: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
    }),
  ),
  v.metadata({ ref: 'column_bound' }),
)

export type ColumnBound = v.InferOutput<typeof ColumnBoundSchema>

export const TableAnnotationPostSchema = v.pipe(
  v.partial(
    v.object({
      bottom_right: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(3)),
      columns: v.array(ColumnBoundSchema),
      first_row_y_bounds: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
      header_bottom_y: v.pipe(v.number(), v.integer()),
      name: v.string(),
      top_left: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(3)),
    }),
  ),
  v.metadata({ ref: 'TableAnnotationPost' }),
)

export type TableAnnotationPost = v.InferOutput<typeof TableAnnotationPostSchema>

export const TagFieldModelGetSchema = v.pipe(
  v.partial(v.object({ tag_fields: v.object({}) })),
  v.metadata({ ref: 'TagFieldModelGet' }),
)

export type TagFieldModelGet = v.InferOutput<typeof TagFieldModelGetSchema>

export const TenantModelGetSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ ref: 'TenantModelGet' }),
)

export type TenantModelGet = v.InferOutput<typeof TenantModelGetSchema>

export const TenantModelPatchSchema = v.pipe(
  v.partial(v.object({ code: v.pipe(v.number(), v.integer()), email: v.string() })),
  v.metadata({ ref: 'TenantModelPatch' }),
)

export type TenantModelPatch = v.InferOutput<typeof TenantModelPatchSchema>

export const TokenModelBaseSchema = v.pipe(
  v.object({
    roles: v.optional(v.pipe(v.array(TokenRoleModelSchema), v.description('the user roles'))),
    username: v.pipe(v.string(), v.description('the user username')),
  }),
  v.metadata({ ref: 'TokenModelBase' }),
)

export type TokenModelBase = v.InferOutput<typeof TokenModelBaseSchema>

export const TokenReplyModelSchema = v.pipe(
  v.object({ authentication_token: v.string() }),
  v.metadata({ ref: 'TokenReplyModel' }),
)

export type TokenReplyModel = v.InferOutput<typeof TokenReplyModelSchema>

export const UserRoleModelSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UserRoleModel' }),
)

export type UserRoleModel = v.InferOutput<typeof UserRoleModelSchema>

export const UserModelGetSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UserModelGet' }),
)

export type UserModelGet = v.InferOutput<typeof UserModelGetSchema>

export const UserRoleModelPatchSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserRoleModelPatch' }),
)

export type UserRoleModelPatch = v.InferOutput<typeof UserRoleModelPatchSchema>

export const UserModelPatchSchema = v.pipe(
  v.partial(
    v.object({
      roles: v.pipe(v.array(UserRoleModelPatchSchema), v.description('the user roles')),
      username: v.pipe(v.string(), v.description('the user username')),
    }),
  ),
  v.metadata({ ref: 'UserModelPatch' }),
)

export type UserModelPatch = v.InferOutput<typeof UserModelPatchSchema>

export const UserModelPostSchema = v.pipe(
  v.object({
    active: v.pipe(v.boolean(), v.description('Inactive users have to reset their password first')),
    password: v.optional(v.pipe(v.string(), v.description('the user password'))),
    roles: v.pipe(v.array(UserRoleModelSchema), v.description('the user roles')),
    username: v.pipe(v.string(), v.description('the user username')),
  }),
  v.metadata({ ref: 'UserModelPost' }),
)

export type UserModelPost = v.InferOutput<typeof UserModelPostSchema>

export const VersionCompareSchema = v.pipe(
  v.object({ cmp_version_1: v.string(), cmp_version_2: v.string(), name: v.string() }),
  v.metadata({ ref: 'VersionCompare' }),
)

export type VersionCompare = v.InferOutput<typeof VersionCompareSchema>

export const AnnotationsSchema = v.pipe(
  v.partial(v.object({ string: v.array(EvaluationAtomSchema) })),
  v.metadata({ ref: 'annotations' }),
)

export type Annotations = v.InferOutput<typeof AnnotationsSchema>

export const CellsSchema = v.pipe(
  v.partial(v.object({ string: EvaluationAtomSchema })),
  v.metadata({ ref: 'cells' }),
)

export type Cells = v.InferOutput<typeof CellsSchema>

export const LinesSchema = v.pipe(
  v.partial(v.object({ string: v.array(CellsSchema) })),
  v.metadata({ ref: 'lines' }),
)

export type Lines = v.InferOutput<typeof LinesSchema>

export const VersionPostSchema = v.pipe(
  v.object({
    annotations: v.optional(AnnotationsSchema),
    cmp_version: v.optional(v.string()),
    evaluate: v.optional(v.boolean(), true),
    lines: v.optional(LinesSchema),
    name: v.optional(v.string()),
    sections: v.optional(v.array(SectionAtomSchema)),
  }),
  v.metadata({ ref: 'VersionPost' }),
)

export type VersionPost = v.InferOutput<typeof VersionPostSchema>

export const WorkflowModelSchema = v.pipe(
  v.partial(v.object({ graph: v.object({}), links: v.object({}), nodes: v.object({}) })),
  v.metadata({ ref: 'WorkflowModel' }),
)

export type WorkflowModel = v.InferOutput<typeof WorkflowModelSchema>

export const DictionarySchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'dictionary' }))

export type Dictionary = v.InferOutput<typeof DictionarySchema>

export const BasicSecurityScheme = {
  description: 'username and password',
  scheme: 'basic',
  type: 'http',
}
export const TokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const APIKeyRequestRequestBody = {
  content: { 'application/json': { schema: resolver(APIKeyRequestSchema) } },
  required: true,
}
export const ConnectionModelPostRequestBody = {
  content: { 'application/json': { schema: resolver(ConnectionModelPostSchema) } },
  required: true,
}
export const DocumentIdsRequestBody = {
  content: { 'application/json': { schema: resolver(DocumentIdsSchema) } },
  required: true,
}
export const IntegrationModelGetRequestBody = {
  content: { 'application/json': { schema: resolver(IntegrationModelGetSchema) } },
  required: true,
}
export const ReportModelPostRequestBody = {
  content: { 'application/json': { schema: resolver(ReportModelPostSchema) } },
  required: true,
}
export const TokenModelBaseRequestBody = {
  content: { 'application/json': { schema: resolver(TokenModelBaseSchema) } },
  required: true,
}
export const DictionaryRequestBody = {
  content: { 'application/json': { schema: resolver(DictionarySchema) } },
  required: true,
}
export const PostStyleSheetResourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(v.object({ file: v.pipe(v.file(), v.description('File to handle')) })),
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
