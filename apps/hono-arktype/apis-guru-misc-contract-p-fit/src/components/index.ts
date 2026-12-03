import { type } from 'arktype'

export const TokenRoleModelSchema = type({
  'document_id?': type('string').describe('limited to a document'),
  'inbox?': type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
  role: type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
})

export type TokenRoleModel = typeof TokenRoleModelSchema.infer

export const APIKeyModelSchema = type({
  active: type('boolean').describe('Is the API Key active or not'),
  'expire_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date at which the API Key will expire'),
  'roles?': type(TokenRoleModelSchema).array().describe('the user roles'),
  token: type('string').describe('Token value'),
  user: type('string').describe('Bearer user'),
})

export type APIKeyModel = typeof APIKeyModelSchema.infer

export const APIKeyRequestSchema = type({
  'active?': type('boolean').describe('Is the API Key active or not'),
  'expire_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date'),
  roles: type(TokenRoleModelSchema).array().describe('Roles to grant to this token bearer'),
  user: type('string').describe('User to give to the bearer'),
  '+': 'reject',
})

export type APIKeyRequest = typeof APIKeyRequestSchema.infer

export const FilterOIdModelDocSchema = type({
  '$oid?': type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
    .describe('Document ID'),
})

export type FilterOIdModelDoc = typeof FilterOIdModelDocSchema.infer

export const FilterOIdModelSchema = type({
  '$oid?': type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
    .describe('Inbox ID'),
})

export type FilterOIdModel = typeof FilterOIdModelSchema.infer

export const FilterOIdListModelSchema = type({ '$in?': type(FilterOIdModelSchema).array() })

export type FilterOIdListModel = typeof FilterOIdListModelSchema.infer

export const FilterTimingsFieldModelSchema = type({ 'timeFrom?': 'string', 'timeTo?': 'string' })

export type FilterTimingsFieldModel = typeof FilterTimingsFieldModelSchema.infer

export const FilterTimeModelSchema = type({
  '$gt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '$gte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '$lt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '$lte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type FilterTimeModel = typeof FilterTimeModelSchema.infer

export const FilterTimingsModelSchema = type({
  'done_time?': FilterTimeModelSchema,
  'feedback_time?': FilterTimeModelSchema,
  'receive_time?': FilterTimeModelSchema,
  'review_start_time?': FilterTimeModelSchema,
  'start_time?': FilterTimeModelSchema,
})

export type FilterTimingsModel = typeof FilterTimingsModelSchema.infer

export const FilterModelSchema = type({
  '_id?': FilterOIdModelDocSchema,
  'inbox?': FilterOIdListModelSchema,
  'timing_fields?': FilterTimingsFieldModelSchema,
  'timings?': FilterTimingsModelSchema,
})

export type FilterModel = typeof FilterModelSchema.infer

export const AggregationPipelinePostSchema = type({
  'filter?': FilterModelSchema,
  'type?':
    "'inbox' | 'get-todo-count' | 'get-todo-escalated-count' | 'get-oldest-todo' | 'get-oldest-escalated-todo' | 'get-finished-me' | 'get-finished-team' | 'next-document' | 'prev-document' | 'get-next-uuid' | 'avg-time'",
})

export type AggregationPipelinePost = typeof AggregationPipelinePostSchema.infer

export const AnnotationOptionsSchema = type({ 'add_text?': 'boolean', 'include?': 'boolean' })

export type AnnotationOptions = typeof AnnotationOptionsSchema.infer

export const AuthModelSchema = type({
  password: type('string').describe('the user password'),
  username: type('string').describe('the user username'),
})

export type AuthModel = typeof AuthModelSchema.infer

export const ChangePasswordModelPostSchema = type({
  'new_password?': type('string').describe("the new user's password"),
  'old_password?': type('string').describe("the old user's password"),
})

export type ChangePasswordModelPost = typeof ChangePasswordModelPostSchema.infer

export const SequenceColumnsAtomModelSchema = type({
  'checked?': 'boolean',
  'field?': 'string',
  'label?': 'string',
})

export type SequenceColumnsAtomModel = typeof SequenceColumnsAtomModelSchema.infer

export const ColumnsHeadersSchema = type({
  'columns_headers?': type(SequenceColumnsAtomModelSchema).array(),
  'inline_headers?': type(SequenceColumnsAtomModelSchema).array(),
})

export type ColumnsHeaders = typeof ColumnsHeadersSchema.infer

export const RoutingAtomSchema = type({ 'and_conditions?': type({}), 'target?': 'string' })

export type RoutingAtom = typeof RoutingAtomSchema.infer

export const ConnectionModelPostSchema = type({
  event:
    "'document_predict' | 'document_evaluate' | 'document_text' | 'document_split' | 'document_delete'",
  integration: type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
  'routing?': type(RoutingAtomSchema).array(),
  'scope?': type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
  what: "'original' | 'reply_to' | 'ready' | 'submit'",
})

export type ConnectionModelPost = typeof ConnectionModelPostSchema.infer

export const ConnectionModelGetSchema = type(ConnectionModelPostSchema).and(type({ id: 'string' }))

export type ConnectionModelGet = typeof ConnectionModelGetSchema.infer

export const CustomAtomSchema = type({})

export type CustomAtom = typeof CustomAtomSchema.infer

export const ExcelAtomSchema = type({
  'add_automation_blockers?': 'boolean',
  'add_confidence?': 'boolean',
  'add_text?': 'boolean',
  enable_key_value: 'boolean',
  'multiple_value_separator?': type('string').narrow(
    (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
  ),
})

export type ExcelAtom = typeof ExcelAtomSchema.infer

export const FilterAtomSchema = type({
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'list?': 'string[]',
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  type: "'project' | 'inbox' | 'document'",
})

export type FilterAtom = typeof FilterAtomSchema.infer

export const CustomOutputPostSchema = type({
  'custom?': CustomAtomSchema,
  'excel?': ExcelAtomSchema,
  'filter?': FilterAtomSchema,
})

export type CustomOutputPost = typeof CustomOutputPostSchema.infer

export const DashboardSettingsModelGetSchema = type({
  'autolearning?': 'boolean',
  'dashboard_timeout?': 'number.integer',
  'default_date_range?': type({}),
  'default_inbox_size?': type({}),
  'default_inbox_sorting?': type({}),
  'flexible_filters?': type(type({})).array(),
  'navigation_menu?': type({}),
  'process_unreadable?': 'boolean',
  'sequence_columns_of_inbox?': ColumnsHeadersSchema,
  'show_digital_annotations?': 'boolean',
  'show_filters?': type({}),
  'show_inbox_actions?': type({}),
  'studio_format_options?': type({}),
  'upload_options?': type({}),
  'welcome_counters?': 'boolean',
  'welcome_counters_options?': type({}),
})

export type DashboardSettingsModelGet = typeof DashboardSettingsModelGetSchema.infer

export const DashboardSettingsModelPatchSchema = type({
  'scope?': 'string',
  'settings?': DashboardSettingsModelGetSchema,
})

export type DashboardSettingsModelPatch = typeof DashboardSettingsModelPatchSchema.infer

export const DataRetentionAtomModelSchema = type({
  'age?': 'number.integer',
  'how?': "'FULL' | 'SOURCE_FILES'",
  'what?': "'ALL' | 'DONE'",
})

export type DataRetentionAtomModel = typeof DataRetentionAtomModelSchema.infer

export const ScopeModelSchema = type({ 'id?': 'string', 'level?': 'string' })

export type ScopeModel = typeof ScopeModelSchema.infer

export const DataRetentionModelSchema = type({
  'scope?': ScopeModelSchema,
  'settings?': type(DataRetentionAtomModelSchema).array(),
})

export type DataRetentionModel = typeof DataRetentionModelSchema.infer

export const DataRetentionModelPatchSchema = type({
  'settings?': type(DataRetentionAtomModelSchema).array(),
})

export type DataRetentionModelPatch = typeof DataRetentionModelPatchSchema.infer

export const DocumentIdsSchema = type({ 'document_ids?': 'string[]' })

export type DocumentIds = typeof DocumentIdsSchema.infer

export const StateModelGetSchema = type({
  'by?': type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
  'since?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'value?': 'boolean',
})

export type StateModelGet = typeof StateModelGetSchema.infer

export const FileModelGetSchema = type({
  'embedded_attachment?': 'boolean',
  'filehash?': 'string',
  'filename?': 'string',
  'leaf?': 'boolean',
  'page?': 'number.integer',
  'page_count?': 'number.integer',
})

export type FileModelGet = typeof FileModelGetSchema.infer

export const StatusDataModelSchema = type({
  'archived?': 'boolean',
  'data?': 'boolean',
  'escalate?': 'boolean',
  'feedback?': 'boolean',
  'lock?': 'boolean',
  'ready_accepted?': 'boolean',
  'ready_attempts?': 'number.integer',
  'reject?': 'boolean',
  'reject_accepted?': 'boolean',
  'reject_attempts?': 'number.integer',
  'sampling?': 'boolean',
  'submit_accepted?': 'boolean',
  'submit_attempts?': 'number.integer',
  'success?': 'boolean',
})

export type StatusDataModel = typeof StatusDataModelSchema.infer

export const TimingsModelGetSchema = type({
  'done_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'feedback_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'processing_period?': 'number',
  'receive_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'submit_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TimingsModelGet = typeof TimingsModelGetSchema.infer

export const DocumentModelGetSchema = type({
  'escalate?': StateModelGetSchema,
  'feedback?': type({}),
  'files?': type(FileModelGetSchema).array(),
  'flag_for_review?': 'boolean',
  id: 'string',
  inbox: type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
  'last_version?': 'string',
  'lock?': StateModelGetSchema,
  'meta_information?': type({}),
  'opened_by?': type(StateModelGetSchema).array(),
  original_filename: 'string',
  page_count: 'number.integer',
  'prediction?': type({}),
  'reject?': StateModelGetSchema,
  'status_data?': StatusDataModelSchema,
  'submitted?': StateModelGetSchema,
  'timings?': TimingsModelGetSchema,
  'usage_data?': type({}),
  'versions?': type(type({})).array(),
})

export type DocumentModelGet = typeof DocumentModelGetSchema.infer

export const DocumentModelPaginatedSchema = type({
  'page?': type('number.integer').describe('Current page number'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'results?': type(DocumentModelGetSchema).array(),
  'total?': type('number.integer').describe('Total number of results'),
})

export type DocumentModelPaginated = typeof DocumentModelPaginatedSchema.infer

export const DocumentTypeModelSchema = type({ 'display_name?': 'string', field_name: 'string' })

export type DocumentTypeModel = typeof DocumentTypeModelSchema.infer

export const DocumentTypeModelGetSchema = type({
  'document_types?': type(DocumentTypeModelSchema).array(),
})

export type DocumentTypeModelGet = typeof DocumentTypeModelGetSchema.infer

export const EnrichmentModelPostSchema = type({})

export type EnrichmentModelPost = typeof EnrichmentModelPostSchema.infer

export const EvaluationAtomSchema = type({
  gold: 'string',
  text: 'string',
  textual_coord: type('number.integer[]').and(type('unknown[] == 6')),
  'visual_coord?': type('number.integer[]').and(type('unknown[] == 6')),
})

export type EvaluationAtom = typeof EvaluationAtomSchema.infer

export const EvaluationsOptionsSchema = type({
  'additional_column?': 'string',
  'include?': 'boolean',
})

export type EvaluationsOptions = typeof EvaluationsOptionsSchema.infer

export const ExtraModelSchema = type({
  'entity_id?': type('string').describe('your entity id'),
  'specification_url?': type('string').describe('Federation metadata document'),
})

export type ExtraModel = typeof ExtraModelSchema.infer

export const SpanDictModelSchema = type({ '*?': type({ '[string]': 'string' }) })

export type SpanDictModel = typeof SpanDictModelSchema.infer

export const FieldSettingsModelSchema = type({
  'default_value?': 'string',
  'expected_pattern?': 'string',
  'nested_field_patterns?': SpanDictModelSchema,
  'override_default_patterns?': 'boolean',
})

export type FieldSettingsModel = typeof FieldSettingsModelSchema.infer

export const FieldSettingsDictModelSchema = type({
  '*?': type({ '[string]': FieldSettingsModelSchema }),
})

export type FieldSettingsDictModel = typeof FieldSettingsDictModelSchema.infer

export const FieldsInMetadataSchema = type({
  'annotations?': 'string[]',
  'lines?': 'string[]',
  'meta_information?': 'string[]',
})

export type FieldsInMetadata = typeof FieldsInMetadataSchema.infer

export const OptionModelSchema = type({
  active: 'boolean',
  'display_name?': 'string',
  name: 'string',
})

export type OptionModel = typeof OptionModelSchema.infer

export const LabelModelSchema = type({
  'category?': "'annotation' | 'tag' | 'separator' | 'computed'",
  'count_in_evaluation?': type('boolean').describe(
    'A flag that determines whether to count this field for evaluation',
  ),
  'description?': type('string').describe('A description of this field'),
  'display_name?': 'string',
  field_name: 'string',
  'formula?': type('string').describe('An excel-like formula for conditional logic'),
  'initialized?': 'boolean',
  'is_library?': 'boolean',
  'mandatory?': 'boolean',
  'mandatory_if?': type({}).describe('A value to decide if mandatory based on other field'),
  'multiple?': 'boolean',
  'options?': type(OptionModelSchema).array(),
  'scope?': "'document' | 'page' | 'section'",
  'type?':
    "'string' | 'date' | 'integer' | 'float' | 'currency' | 'alphanumeric' | 'national_identification_number_be' | 'boolean' | 'datetime' | 'address'",
  'visible?': 'boolean',
  'visible_if?': type({}).describe('A value to decide if shown in UI'),
})

export type LabelModel = typeof LabelModelSchema.infer

export const SectionModelSchema = type({ name: 'string', page: 'number.integer' })

export type SectionModel = typeof SectionModelSchema.infer

export const TableModelSchema = type({
  'collapsed?': 'boolean',
  'columns?': type(LabelModelSchema).array(),
  'contains_line_items?': 'boolean',
  'initialized?': 'boolean',
  'label?': 'string',
  'scope?': "'document' | 'page' | 'section'",
})

export type TableModel = typeof TableModelSchema.infer

export const FormatModelGetSchema = type({
  'document_types?': type(DocumentTypeModelSchema).array(),
  id: 'string',
  'labels?': type(LabelModelSchema).array(),
  'name?': 'string',
  'separators?': type(SectionModelSchema).array(),
  'table_types?': type(TableModelSchema).array(),
})

export type FormatModelGet = typeof FormatModelGetSchema.infer

export const FormatModelPatchSchema = type({
  'display_name?': 'string',
  'document_types?': type(DocumentTypeModelSchema).array(),
  'labels?': type(LabelModelSchema).array(),
  'name?': 'string',
  'separators?': type(SectionModelSchema).array(),
  'table_types?': type(TableModelSchema).array(),
})

export type FormatModelPatch = typeof FormatModelPatchSchema.infer

export const FormatModelPostSchema = type({
  'display_name?': 'string',
  'document_types?': type(DocumentTypeModelSchema).array(),
  labels: type(LabelModelSchema).array(),
  name: 'string',
  'separators?': type(SectionModelSchema).array(),
  'table_types?': type(TableModelSchema).array(),
})

export type FormatModelPost = typeof FormatModelPostSchema.infer

export const InboxModelPostSchema = type({
  name: 'string',
  project: type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
})

export type InboxModelPost = typeof InboxModelPostSchema.infer

export const InboxModelGetSchema = type(InboxModelPostSchema).and(type({ id: 'string' }))

export type InboxModelGet = typeof InboxModelGetSchema.infer

export const InboxModelPatchSchema = type({
  'name?': 'string',
  'project?': type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
})

export type InboxModelPatch = typeof InboxModelPatchSchema.infer

export const IntegrationModelGetSchema = type({
  'type?':
    "'webhook' | 'dropbox' | 'office365' | 'email' | 'imap' | 'sftp' | 'smtp' | 'service_bus'",
})

export type IntegrationModelGet = typeof IntegrationModelGetSchema.infer

export const KeyValyePairSettingsModelSchema = type({
  'classification_cutoff?': 'number.integer',
  'rule_config?': type({}),
  'splitting_cutoff?': 'number.integer',
  'uer_pre_config?': type({}),
})

export type KeyValyePairSettingsModel = typeof KeyValyePairSettingsModelSchema.infer

export const MetadataOptionsSchema = type({
  'columns?': 'string[]',
  'fields?': FieldsInMetadataSchema,
  'include?': 'boolean',
  'rename?': type({}),
})

export type MetadataOptions = typeof MetadataOptionsSchema.infer

export const PermissionsModelSchema = type({
  'create_dropbox_user?': 'boolean',
  'create_inbox?': 'boolean',
  'create_webhook?': 'boolean',
  'de_escalate_document?': 'boolean',
  'delete_tenant?': 'boolean',
  'delete_webhook?': 'boolean',
  'edit_backend_settings?': 'boolean',
  'edit_beats?': 'boolean',
  'edit_dashboard_settings?': 'boolean',
  'edit_data_retention_settings?': 'boolean',
  'edit_flow_settings?': 'boolean',
  'edit_format_settings?': 'boolean',
  'edit_integration_settings?': 'boolean',
  'edit_integrations?': 'boolean',
  'edit_predictor_settings?': 'boolean',
  'edit_reports?': 'boolean',
  'edit_retention_settings?': 'boolean',
  'edit_review_settings?': 'boolean',
  'edit_roles?': 'boolean',
  'edit_sampling_settings?': 'boolean',
  'edit_security_settings?': 'boolean',
  'edit_templates?': 'boolean',
  'edit_thresholds_settings?': 'boolean',
  'edit_translations?': 'boolean',
  'edit_users?': 'boolean',
  'escalate_document?': 'boolean',
  'never_twice?': 'boolean',
  'pick_next_escalated?': 'boolean',
  'read_beats?': 'boolean',
  'read_data_retention_settings?': 'boolean',
  'read_feedback?': 'boolean',
  'read_integrations?': 'boolean',
  'read_release_notes?': 'boolean',
  'read_reports?': 'boolean',
  'read_thresholds_settings?': 'boolean',
  'read_webhook?': 'boolean',
  'reject_document?': 'boolean',
  'release_lock?': 'boolean',
  'review?': 'boolean',
  'submit?': 'boolean',
  'update_webhook?': 'boolean',
  'upload?': 'boolean',
  'versions?': 'boolean',
  'view_api_keys?': 'boolean',
  'view_list?': 'boolean',
  'view_projects?': 'boolean',
  'view_statistics?': 'boolean',
  'view_templates?': 'boolean',
  'write_feedback?': 'boolean',
  'write_release_notes?': 'boolean',
})

export type PermissionsModel = typeof PermissionsModelSchema.infer

export const TableExtractionSettingsModelSchema = type({
  'field_settings?': FieldSettingsDictModelSchema,
})

export type TableExtractionSettingsModel = typeof TableExtractionSettingsModelSchema.infer

export const PredictorSettingModelSchema = type({
  'blacklist?': type({}),
  'expected_values?': type({}),
  'fallback?': type({}),
  'key_value_pairs?': KeyValyePairSettingsModelSchema,
  'table_extraction_settings?': TableExtractionSettingsModelSchema,
  'whitelist?': type({}),
})

export type PredictorSettingModel = typeof PredictorSettingModelSchema.infer

export const PredictorModelGetSchema = type(PredictorSettingModelSchema).and(
  type({ scope: 'string' }),
)

export type PredictorModelGet = typeof PredictorModelGetSchema.infer

export const ProjectModelPatchSchema = type({
  'default_document_type?': type('string').describe('This format is chosen as fallback'),
  'default_format?': type('string').describe('This format is chosen as fallback'),
  'formats?': type(type(type('string').describe('format IDs')).array()).and(type('unknown[] >= 1')),
  'name?': 'string',
  'split_into_sections?': 'boolean',
  'sub_page_splitting?': 'boolean',
  'timeout?': 'number.integer',
})

export type ProjectModelPatch = typeof ProjectModelPatchSchema.infer

export const ProjectModelPostSchema = type({
  'default_document_type?': type('string').describe('This format is chosen as fallback'),
  'default_format?': type('string').describe('This format is chosen as fallback'),
  formats: type(type(type('string').describe('format IDs')).array()).and(type('unknown[] >= 1')),
  name: 'string',
  split_into_sections: 'boolean',
  sub_page_splitting: 'boolean',
  'timeout?': 'number.integer',
})

export type ProjectModelPost = typeof ProjectModelPostSchema.infer

export const SimpleIncludeSchema = type({ 'include?': 'boolean' })

export type SimpleInclude = typeof SimpleIncludeSchema.infer

export const ReportModelPostSchema = type({
  'annotations?': AnnotationOptionsSchema,
  'automation_blockers?': SimpleIncludeSchema,
  'automation_score?': SimpleIncludeSchema,
  'automation_what_if?': SimpleIncludeSchema,
  'cover?': SimpleIncludeSchema,
  'documents?': type(
    type('string')
      .and(/[A-z0-9]/)
      .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
  ).array(),
  'elapse_time?': SimpleIncludeSchema,
  'evaluations?': EvaluationsOptionsSchema,
  'field_automation?': SimpleIncludeSchema,
  'inboxes?': type(
    type('string')
      .and(/[A-z0-9]/)
      .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
  ).array(),
  'lines?': SimpleIncludeSchema,
  'metadata?': MetadataOptionsSchema,
  'name?': 'string',
  'page_classification?': SimpleIncludeSchema,
  'projects?': type(
    type('string')
      .and(/[A-z0-9]/)
      .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
  ).array(),
  'sections?': SimpleIncludeSchema,
  'separator?': 'string',
  'sources?': type("'human' | 'machine'").array(),
  'text?': SimpleIncludeSchema,
  'version_name?': 'string',
})

export type ReportModelPost = typeof ReportModelPostSchema.infer

export const ReportModelFullGenerateSchema = type(ReportModelPostSchema).and(
  type({
    'delivery_method?': "'email' | 'download'",
    'email?': 'string',
    'end_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'start_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
)

export type ReportModelFullGenerate = typeof ReportModelFullGenerateSchema.infer

export const ReportModelGetSchema = type(ReportModelPostSchema).and(type({ id: 'string' }))

export type ReportModelGet = typeof ReportModelGetSchema.infer

export const ResetPasswordModelPostSchema = type({
  'new_password?': type('string').describe("the new user's password"),
  'token?': type('string').describe('the token to reset the password'),
  'user_name?': type('string').describe('the username'),
})

export type ResetPasswordModelPost = typeof ResetPasswordModelPostSchema.infer

export const ReviewSettingsModelGetSchema = type({
  'default_zoom?': type({}),
  'first_toolbar?': type({}),
  'lock_expiry?': type({}),
  'review_options?': type({}),
  'second_toolbar?': type({}),
})

export type ReviewSettingsModelGet = typeof ReviewSettingsModelGetSchema.infer

export const ReviewSettingsModelPatchSchema = type({
  'scope?': 'string',
  'settings?': ReviewSettingsModelGetSchema,
})

export type ReviewSettingsModelPatch = typeof ReviewSettingsModelPatchSchema.infer

export const RoleModelPostSchema = type({ name: 'string', permissions: PermissionsModelSchema })

export type RoleModelPost = typeof RoleModelPostSchema.infer

export const RoleModelGetSchema = type(RoleModelPostSchema).and(type({ id: 'string' }))

export type RoleModelGet = typeof RoleModelGetSchema.infer

export const RoleModelPatchSchema = type({
  'name?': 'string',
  'permissions?': PermissionsModelSchema,
})

export type RoleModelPatch = typeof RoleModelPatchSchema.infer

export const RuleConfigModelSchema = type({ 'rule_config?': type({}) })

export type RuleConfigModel = typeof RuleConfigModelSchema.infer

export const RuleConfigModelGetSchema = type(RuleConfigModelSchema).and(type({ scope: 'string' }))

export type RuleConfigModelGet = typeof RuleConfigModelGetSchema.infer

export const SamplingModelPatchSchema = type({
  'auto_reject_FFR?': 'number.integer',
  'auto_submit_FFR?': 'number.integer',
  'second_pass_FFR?': 'number.integer',
  'second_pass_STP?': 'number.integer',
})

export type SamplingModelPatch = typeof SamplingModelPatchSchema.infer

export const SamplingModelGetSchema = type(SamplingModelPatchSchema).and(type({ scope: 'string' }))

export type SamplingModelGet = typeof SamplingModelGetSchema.infer

export const SectionAtomSchema = type({
  'confidence?': 'number.integer',
  'document_type?': 'string',
  'format?': type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
  page: 'number.integer',
})

export type SectionAtom = typeof SectionAtomSchema.infer

export const ThresholdModelSchema = type({
  'annotations?': type({}),
  'lines?': type({}),
  'sections?': type({}),
})

export type ThresholdModel = typeof ThresholdModelSchema.infer

export const SettingThresholdModelPatchSchema = type({ 'thresholds?': ThresholdModelSchema })

export type SettingThresholdModelPatch = typeof SettingThresholdModelPatchSchema.infer

export const SettingThresholdModelGetSchema = type(SettingThresholdModelPatchSchema).and(
  type({ 'scope?': 'string' }),
)

export type SettingThresholdModelGet = typeof SettingThresholdModelGetSchema.infer

export const SsoConfigModelSchema = type({
  'extra?': ExtraModelSchema,
  provider: type('string').describe(
    'usually your company name, only used for visualisation: log in as <provider> employee',
  ),
  'type?': type("'saml'").describe('Type of SSO integration, for now only SAML is supported'),
  'url?': type('string').describe('SAML-P sign-on endpoint'),
})

export type SsoConfigModel = typeof SsoConfigModelSchema.infer

export const SsoConfigModelGetSchema = type({
  'extra?': ExtraModelSchema,
  id: 'string',
  provider: type('string').describe(
    'usually your company name, only used for visualisation: log in as <provider> employee',
  ),
  'type?': type("'saml'").describe('Type of SSO integration, for now only SAML is supported'),
  'url?': type('string').describe('SAML-P sign-on endpoint'),
})

export type SsoConfigModelGet = typeof SsoConfigModelGetSchema.infer

export const SsoModelSchema = type({
  'token?': type('string').describe('the access token (JWT for oauth or SAML response)'),
  'type?': type("'oauth' | 'saml'").describe('the type of SSO token'),
})

export type SsoModel = typeof SsoModelSchema.infer

export const StatusDataPostSchema = type({
  'escalate?': StateModelGetSchema,
  'last_version?': 'string',
  'lock?': StateModelGetSchema,
  'opened_by?': StateModelGetSchema,
  'reject?': StateModelGetSchema,
  'status_data?': StatusDataModelSchema,
  'submitted?': StateModelGetSchema,
  'timings?': TimingsModelGetSchema,
})

export type StatusDataPost = typeof StatusDataPostSchema.infer

export const ColumnBoundSchema = type({
  'field_name?': 'string',
  'x_bounds?': type('number.integer[]').and(type('unknown[] == 2')),
})

export type ColumnBound = typeof ColumnBoundSchema.infer

export const TableAnnotationPostSchema = type({
  'bottom_right?': type('number.integer[]').and(type('unknown[] == 3')),
  'columns?': type(ColumnBoundSchema).array(),
  'first_row_y_bounds?': type('number.integer[]').and(type('unknown[] == 2')),
  'header_bottom_y?': 'number.integer',
  'name?': 'string',
  'top_left?': type('number.integer[]').and(type('unknown[] == 3')),
})

export type TableAnnotationPost = typeof TableAnnotationPostSchema.infer

export const TagFieldModelGetSchema = type({ 'tag_fields?': type({}) })

export type TagFieldModelGet = typeof TagFieldModelGetSchema.infer

export const TenantModelGetSchema = type({ id: 'string' })

export type TenantModelGet = typeof TenantModelGetSchema.infer

export const TenantModelPatchSchema = type({ 'code?': 'number.integer', 'email?': 'string' })

export type TenantModelPatch = typeof TenantModelPatchSchema.infer

export const TokenModelBaseSchema = type({
  'roles?': type(TokenRoleModelSchema).array().describe('the user roles'),
  username: type('string').describe('the user username'),
})

export type TokenModelBase = typeof TokenModelBaseSchema.infer

export const TokenReplyModelSchema = type({ authentication_token: 'string' })

export type TokenReplyModel = typeof TokenReplyModelSchema.infer

export const UserRoleModelSchema = type({
  'document_id?': type('string').describe('limited to a document'),
  'inbox?': type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
  role: type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
})

export type UserRoleModel = typeof UserRoleModelSchema.infer

export const UserModelGetSchema = type({
  active: type('boolean').describe('Inactive users have to reset their password first'),
  'confirmed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  roles: type(UserRoleModelSchema).array().describe('the user roles'),
  username: type('string').describe('the user username'),
})

export type UserModelGet = typeof UserModelGetSchema.infer

export const UserRoleModelPatchSchema = type({
  'inbox?': type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
  'role?': type('string')
    .and(/[A-z0-9]/)
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
})

export type UserRoleModelPatch = typeof UserRoleModelPatchSchema.infer

export const UserModelPatchSchema = type({
  'roles?': type(UserRoleModelPatchSchema).array().describe('the user roles'),
  'username?': type('string').describe('the user username'),
})

export type UserModelPatch = typeof UserModelPatchSchema.infer

export const UserModelPostSchema = type({
  active: type('boolean').describe('Inactive users have to reset their password first'),
  'password?': type('string').describe('the user password'),
  roles: type(UserRoleModelSchema).array().describe('the user roles'),
  username: type('string').describe('the user username'),
})

export type UserModelPost = typeof UserModelPostSchema.infer

export const VersionCompareSchema = type({
  cmp_version_1: 'string',
  cmp_version_2: 'string',
  name: 'string',
})

export type VersionCompare = typeof VersionCompareSchema.infer

export const AnnotationsSchema = type({ 'string?': type(EvaluationAtomSchema).array() })

export type Annotations = typeof AnnotationsSchema.infer

export const CellsSchema = type({ 'string?': EvaluationAtomSchema })

export type Cells = typeof CellsSchema.infer

export const LinesSchema = type({ 'string?': type(CellsSchema).array() })

export type Lines = typeof LinesSchema.infer

export const VersionPostSchema = type({
  'annotations?': AnnotationsSchema,
  'cmp_version?': 'string',
  'evaluate?': 'boolean',
  'lines?': LinesSchema,
  'name?': 'string',
  'sections?': type(SectionAtomSchema).array(),
})

export type VersionPost = typeof VersionPostSchema.infer

export const WorkflowModelSchema = type({
  'graph?': type({}),
  'links?': type({}),
  'nodes?': type({}),
})

export type WorkflowModel = typeof WorkflowModelSchema.infer

export const DictionarySchema = type({})

export type Dictionary = typeof DictionarySchema.infer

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
    'multipart/form-data': { schema: type({ file: type('File').describe('File to handle') }) },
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
