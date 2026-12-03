import { Type, type Static } from 'typebox'

export const TokenRoleModelSchema = Type.Object({
  document_id: Type.Optional(Type.String({ description: 'limited to a document' })),
  inbox: Type.Optional(
    Type.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      examples: ['abcdef123456789abcdef123'],
    }),
  ),
  role: Type.String({
    pattern: '[A-z0-9]',
    minLength: 24,
    maxLength: 24,
    examples: ['abcdef123456789abcdef123'],
  }),
})

export type TokenRoleModel = Static<typeof TokenRoleModelSchema>

export const APIKeyModelSchema = Type.Object({
  active: Type.Boolean({ description: 'Is the API Key active or not' }),
  expire_at: Type.Optional(
    Type.String({ format: 'date-time', description: 'The date at which the API Key will expire' }),
  ),
  roles: Type.Optional(Type.Array(TokenRoleModelSchema, { description: 'the user roles' })),
  token: Type.String({ description: 'Token value' }),
  user: Type.String({ description: 'Bearer user' }),
})

export type APIKeyModel = Static<typeof APIKeyModelSchema>

export const APIKeyRequestSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Is the API Key active or not' })),
    expire_at: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
    roles: Type.Array(TokenRoleModelSchema, { description: 'Roles to grant to this token bearer' }),
    user: Type.String({ description: 'User to give to the bearer' }),
  },
  { additionalProperties: false },
)

export type APIKeyRequest = Static<typeof APIKeyRequestSchema>

export const FilterOIdModelDocSchema = Type.Object({
  $oid: Type.Optional(
    Type.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      description: 'Document ID',
      examples: ['abcdef123456789abcdef123'],
    }),
  ),
})

export type FilterOIdModelDoc = Static<typeof FilterOIdModelDocSchema>

export const FilterOIdModelSchema = Type.Object({
  $oid: Type.Optional(
    Type.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      description: 'Inbox ID',
      examples: ['abcdef123456789abcdef123'],
    }),
  ),
})

export type FilterOIdModel = Static<typeof FilterOIdModelSchema>

export const FilterOIdListModelSchema = Type.Object({
  $in: Type.Optional(Type.Array(FilterOIdModelSchema)),
})

export type FilterOIdListModel = Static<typeof FilterOIdListModelSchema>

export const FilterTimingsFieldModelSchema = Type.Object({
  timeFrom: Type.Optional(Type.String()),
  timeTo: Type.Optional(Type.String()),
})

export type FilterTimingsFieldModel = Static<typeof FilterTimingsFieldModelSchema>

export const FilterTimeModelSchema = Type.Object({
  $gt: Type.Optional(Type.String({ format: 'date-time' })),
  $gte: Type.Optional(Type.String({ format: 'date-time' })),
  $lt: Type.Optional(Type.String({ format: 'date-time' })),
  $lte: Type.Optional(Type.String({ format: 'date-time' })),
})

export type FilterTimeModel = Static<typeof FilterTimeModelSchema>

export const FilterTimingsModelSchema = Type.Object({
  done_time: Type.Optional(FilterTimeModelSchema),
  feedback_time: Type.Optional(FilterTimeModelSchema),
  receive_time: Type.Optional(FilterTimeModelSchema),
  review_start_time: Type.Optional(FilterTimeModelSchema),
  start_time: Type.Optional(FilterTimeModelSchema),
})

export type FilterTimingsModel = Static<typeof FilterTimingsModelSchema>

export const FilterModelSchema = Type.Object({
  _id: Type.Optional(FilterOIdModelDocSchema),
  inbox: Type.Optional(FilterOIdListModelSchema),
  timing_fields: Type.Optional(FilterTimingsFieldModelSchema),
  timings: Type.Optional(FilterTimingsModelSchema),
})

export type FilterModel = Static<typeof FilterModelSchema>

export const AggregationPipelinePostSchema = Type.Object({
  filter: Type.Optional(FilterModelSchema),
  type: Type.Optional(
    Type.Union(
      [
        Type.Literal('inbox'),
        Type.Literal('get-todo-count'),
        Type.Literal('get-todo-escalated-count'),
        Type.Literal('get-oldest-todo'),
        Type.Literal('get-oldest-escalated-todo'),
        Type.Literal('get-finished-me'),
        Type.Literal('get-finished-team'),
        Type.Literal('next-document'),
        Type.Literal('prev-document'),
        Type.Literal('get-next-uuid'),
        Type.Literal('avg-time'),
      ],
      { examples: ['inbox'] },
    ),
  ),
})

export type AggregationPipelinePost = Static<typeof AggregationPipelinePostSchema>

export const AnnotationOptionsSchema = Type.Object({
  add_text: Type.Optional(Type.Boolean({ default: false })),
  include: Type.Optional(Type.Boolean({ default: false })),
})

export type AnnotationOptions = Static<typeof AnnotationOptionsSchema>

export const AuthModelSchema = Type.Object({
  password: Type.String({ description: 'the user password' }),
  username: Type.String({ description: 'the user username' }),
})

export type AuthModel = Static<typeof AuthModelSchema>

export const ChangePasswordModelPostSchema = Type.Object({
  new_password: Type.Optional(Type.String({ description: "the new user's password" })),
  old_password: Type.Optional(Type.String({ description: "the old user's password" })),
})

export type ChangePasswordModelPost = Static<typeof ChangePasswordModelPostSchema>

export const SequenceColumnsAtomModelSchema = Type.Object({
  checked: Type.Optional(Type.Boolean()),
  field: Type.Optional(Type.String()),
  label: Type.Optional(Type.String()),
})

export type SequenceColumnsAtomModel = Static<typeof SequenceColumnsAtomModelSchema>

export const ColumnsHeadersSchema = Type.Object({
  columns_headers: Type.Optional(Type.Array(SequenceColumnsAtomModelSchema)),
  inline_headers: Type.Optional(Type.Array(SequenceColumnsAtomModelSchema)),
})

export type ColumnsHeaders = Static<typeof ColumnsHeadersSchema>

export const RoutingAtomSchema = Type.Object({
  and_conditions: Type.Optional(Type.Object({})),
  target: Type.Optional(Type.String()),
})

export type RoutingAtom = Static<typeof RoutingAtomSchema>

export const ConnectionModelPostSchema = Type.Object({
  event: Type.Union(
    [
      Type.Literal('document_predict'),
      Type.Literal('document_evaluate'),
      Type.Literal('document_text'),
      Type.Literal('document_split'),
      Type.Literal('document_delete'),
    ],
    { examples: ['document_predict'] },
  ),
  integration: Type.String({
    pattern: '[A-z0-9]',
    minLength: 24,
    maxLength: 24,
    examples: ['abcdef123456789abcdef123'],
  }),
  routing: Type.Optional(Type.Array(RoutingAtomSchema)),
  scope: Type.Optional(
    Type.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      examples: ['abcdef123456789abcdef123'],
    }),
  ),
  what: Type.Union(
    [
      Type.Literal('original'),
      Type.Literal('reply_to'),
      Type.Literal('ready'),
      Type.Literal('submit'),
    ],
    { examples: ['original'] },
  ),
})

export type ConnectionModelPost = Static<typeof ConnectionModelPostSchema>

export const ConnectionModelGetSchema = Type.Intersect([
  ConnectionModelPostSchema,
  Type.Object({ id: Type.String() }),
])

export type ConnectionModelGet = Static<typeof ConnectionModelGetSchema>

export const CustomAtomSchema = Type.Object({})

export type CustomAtom = Static<typeof CustomAtomSchema>

export const ExcelAtomSchema = Type.Object({
  add_automation_blockers: Type.Optional(Type.Boolean({ examples: [false] })),
  add_confidence: Type.Optional(Type.Boolean({ examples: [false] })),
  add_text: Type.Optional(Type.Boolean({ examples: [true] })),
  enable_key_value: Type.Boolean({ examples: [false] }),
  multiple_value_separator: Type.Optional(
    Type.String({ minLength: 1, maxLength: 1, examples: [';'] }),
  ),
})

export type ExcelAtom = Static<typeof ExcelAtomSchema>

export const FilterAtomSchema = Type.Object({
  end_date: Type.Optional(Type.String({ format: 'date-time' })),
  list: Type.Optional(Type.Array(Type.String())),
  start_date: Type.Optional(Type.String({ format: 'date-time' })),
  type: Type.Union([Type.Literal('project'), Type.Literal('inbox'), Type.Literal('document')], {
    examples: ['project'],
  }),
})

export type FilterAtom = Static<typeof FilterAtomSchema>

export const CustomOutputPostSchema = Type.Object({
  custom: Type.Optional(CustomAtomSchema),
  excel: Type.Optional(ExcelAtomSchema),
  filter: Type.Optional(FilterAtomSchema),
})

export type CustomOutputPost = Static<typeof CustomOutputPostSchema>

export const DashboardSettingsModelGetSchema = Type.Object({
  autolearning: Type.Optional(Type.Boolean()),
  dashboard_timeout: Type.Optional(Type.Integer()),
  default_date_range: Type.Optional(Type.Object({})),
  default_inbox_size: Type.Optional(Type.Object({})),
  default_inbox_sorting: Type.Optional(Type.Object({})),
  flexible_filters: Type.Optional(Type.Array(Type.Object({}))),
  navigation_menu: Type.Optional(Type.Object({})),
  process_unreadable: Type.Optional(Type.Boolean()),
  sequence_columns_of_inbox: Type.Optional(ColumnsHeadersSchema),
  show_digital_annotations: Type.Optional(Type.Boolean()),
  show_filters: Type.Optional(Type.Object({})),
  show_inbox_actions: Type.Optional(Type.Object({})),
  studio_format_options: Type.Optional(Type.Object({})),
  upload_options: Type.Optional(Type.Object({})),
  welcome_counters: Type.Optional(Type.Boolean()),
  welcome_counters_options: Type.Optional(Type.Object({})),
})

export type DashboardSettingsModelGet = Static<typeof DashboardSettingsModelGetSchema>

export const DashboardSettingsModelPatchSchema = Type.Object({
  scope: Type.Optional(Type.String()),
  settings: Type.Optional(DashboardSettingsModelGetSchema),
})

export type DashboardSettingsModelPatch = Static<typeof DashboardSettingsModelPatchSchema>

export const DataRetentionAtomModelSchema = Type.Object({
  age: Type.Optional(Type.Integer({ examples: [30], default: -1 })),
  how: Type.Optional(
    Type.Union([Type.Literal('FULL'), Type.Literal('SOURCE_FILES')], {
      examples: ['FULL'],
      default: 'FULL',
    }),
  ),
  what: Type.Optional(
    Type.Union([Type.Literal('ALL'), Type.Literal('DONE')], { examples: ['ALL'], default: 'ALL' }),
  ),
})

export type DataRetentionAtomModel = Static<typeof DataRetentionAtomModelSchema>

export const ScopeModelSchema = Type.Object({
  id: Type.Optional(Type.String()),
  level: Type.Optional(Type.String()),
})

export type ScopeModel = Static<typeof ScopeModelSchema>

export const DataRetentionModelSchema = Type.Object({
  scope: Type.Optional(ScopeModelSchema),
  settings: Type.Optional(Type.Array(DataRetentionAtomModelSchema)),
})

export type DataRetentionModel = Static<typeof DataRetentionModelSchema>

export const DataRetentionModelPatchSchema = Type.Object({
  settings: Type.Optional(Type.Array(DataRetentionAtomModelSchema)),
})

export type DataRetentionModelPatch = Static<typeof DataRetentionModelPatchSchema>

export const DocumentIdsSchema = Type.Object({
  document_ids: Type.Optional(Type.Array(Type.String({ examples: ['abcdef123456789abcdef123'] }))),
})

export type DocumentIds = Static<typeof DocumentIdsSchema>

export const StateModelGetSchema = Type.Object({
  by: Type.Optional(
    Type.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      examples: ['abcdef123456789abcdef123'],
    }),
  ),
  since: Type.Optional(Type.String({ format: 'date-time' })),
  value: Type.Optional(Type.Boolean()),
})

export type StateModelGet = Static<typeof StateModelGetSchema>

export const FileModelGetSchema = Type.Object({
  embedded_attachment: Type.Optional(Type.Boolean()),
  filehash: Type.Optional(Type.String()),
  filename: Type.Optional(Type.String()),
  leaf: Type.Optional(Type.Boolean()),
  page: Type.Optional(Type.Integer()),
  page_count: Type.Optional(Type.Integer()),
})

export type FileModelGet = Static<typeof FileModelGetSchema>

export const StatusDataModelSchema = Type.Object({
  archived: Type.Optional(Type.Boolean()),
  data: Type.Optional(Type.Boolean()),
  escalate: Type.Optional(Type.Boolean()),
  feedback: Type.Optional(Type.Boolean()),
  lock: Type.Optional(Type.Boolean()),
  ready_accepted: Type.Optional(Type.Boolean()),
  ready_attempts: Type.Optional(Type.Integer()),
  reject: Type.Optional(Type.Boolean()),
  reject_accepted: Type.Optional(Type.Boolean()),
  reject_attempts: Type.Optional(Type.Integer()),
  sampling: Type.Optional(Type.Boolean()),
  submit_accepted: Type.Optional(Type.Boolean()),
  submit_attempts: Type.Optional(Type.Integer()),
  success: Type.Optional(Type.Boolean()),
})

export type StatusDataModel = Static<typeof StatusDataModelSchema>

export const TimingsModelGetSchema = Type.Object({
  done_time: Type.Optional(Type.String({ format: 'date-time' })),
  feedback_time: Type.Optional(Type.String({ format: 'date-time' })),
  processing_period: Type.Optional(Type.Number()),
  receive_time: Type.Optional(Type.String({ format: 'date-time' })),
  start_time: Type.Optional(Type.String({ format: 'date-time' })),
  submit_time: Type.Optional(Type.String({ format: 'date-time' })),
})

export type TimingsModelGet = Static<typeof TimingsModelGetSchema>

export const DocumentModelGetSchema = Type.Object({
  escalate: Type.Optional(StateModelGetSchema),
  feedback: Type.Optional(Type.Object({})),
  files: Type.Optional(Type.Array(FileModelGetSchema)),
  flag_for_review: Type.Optional(Type.Boolean()),
  id: Type.String(),
  inbox: Type.String({
    pattern: '[A-z0-9]',
    minLength: 24,
    maxLength: 24,
    examples: ['abcdef123456789abcdef123'],
  }),
  last_version: Type.Optional(Type.String()),
  lock: Type.Optional(StateModelGetSchema),
  meta_information: Type.Optional(Type.Object({})),
  opened_by: Type.Optional(Type.Array(StateModelGetSchema)),
  original_filename: Type.String(),
  page_count: Type.Integer(),
  prediction: Type.Optional(Type.Object({})),
  reject: Type.Optional(StateModelGetSchema),
  status_data: Type.Optional(StatusDataModelSchema),
  submitted: Type.Optional(StateModelGetSchema),
  timings: Type.Optional(TimingsModelGetSchema),
  usage_data: Type.Optional(Type.Object({})),
  versions: Type.Optional(Type.Array(Type.Object({}))),
})

export type DocumentModelGet = Static<typeof DocumentModelGetSchema>

export const DocumentModelPaginatedSchema = Type.Object({
  page: Type.Optional(Type.Integer({ description: 'Current page number' })),
  per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
  results: Type.Optional(Type.Array(DocumentModelGetSchema)),
  total: Type.Optional(Type.Integer({ description: 'Total number of results' })),
})

export type DocumentModelPaginated = Static<typeof DocumentModelPaginatedSchema>

export const DocumentTypeModelSchema = Type.Object({
  display_name: Type.Optional(Type.String()),
  field_name: Type.String(),
})

export type DocumentTypeModel = Static<typeof DocumentTypeModelSchema>

export const DocumentTypeModelGetSchema = Type.Object({
  document_types: Type.Optional(Type.Array(DocumentTypeModelSchema)),
})

export type DocumentTypeModelGet = Static<typeof DocumentTypeModelGetSchema>

export const EnrichmentModelPostSchema = Type.Object({})

export type EnrichmentModelPost = Static<typeof EnrichmentModelPostSchema>

export const EvaluationAtomSchema = Type.Object({
  gold: Type.String(),
  text: Type.String(),
  textual_coord: Type.Array(Type.Integer(), { minItems: 6, maxItems: 6 }),
  visual_coord: Type.Optional(Type.Array(Type.Integer(), { minItems: 6, maxItems: 6 })),
})

export type EvaluationAtom = Static<typeof EvaluationAtomSchema>

export const EvaluationsOptionsSchema = Type.Object({
  additional_column: Type.Optional(Type.String()),
  include: Type.Optional(Type.Boolean({ default: false })),
})

export type EvaluationsOptions = Static<typeof EvaluationsOptionsSchema>

export const ExtraModelSchema = Type.Object({
  entity_id: Type.Optional(
    Type.String({
      description: 'your entity id',
      examples: ['spn:d6b4feb1-a0bb-408a-b813-6e4eba3e5fef'],
    }),
  ),
  specification_url: Type.Optional(
    Type.String({
      description: 'Federation metadata document',
      examples: [
        'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/federationmetadata/2007-06/federationmetadata.xml',
      ],
    }),
  ),
})

export type ExtraModel = Static<typeof ExtraModelSchema>

export const SpanDictModelSchema = Type.Object({
  '*': Type.Optional(Type.Record(Type.String(), Type.String())),
})

export type SpanDictModel = Static<typeof SpanDictModelSchema>

export const FieldSettingsModelSchema = Type.Object({
  default_value: Type.Optional(Type.String()),
  expected_pattern: Type.Optional(Type.String()),
  nested_field_patterns: Type.Optional(SpanDictModelSchema),
  override_default_patterns: Type.Optional(Type.Boolean()),
})

export type FieldSettingsModel = Static<typeof FieldSettingsModelSchema>

export const FieldSettingsDictModelSchema = Type.Object({
  '*': Type.Optional(Type.Record(Type.String(), FieldSettingsModelSchema)),
})

export type FieldSettingsDictModel = Static<typeof FieldSettingsDictModelSchema>

export const FieldsInMetadataSchema = Type.Object({
  annotations: Type.Optional(Type.Array(Type.String())),
  lines: Type.Optional(Type.Array(Type.String())),
  meta_information: Type.Optional(Type.Array(Type.String())),
})

export type FieldsInMetadata = Static<typeof FieldsInMetadataSchema>

export const OptionModelSchema = Type.Object({
  active: Type.Boolean(),
  display_name: Type.Optional(Type.String()),
  name: Type.String(),
})

export type OptionModel = Static<typeof OptionModelSchema>

export const LabelModelSchema = Type.Object({
  category: Type.Optional(
    Type.Union(
      [
        Type.Literal('annotation'),
        Type.Literal('tag'),
        Type.Literal('separator'),
        Type.Literal('computed'),
      ],
      { examples: ['annotation'], default: 'annotation' },
    ),
  ),
  count_in_evaluation: Type.Optional(
    Type.Boolean({
      description: 'A flag that determines whether to count this field for evaluation',
      default: true,
    }),
  ),
  description: Type.Optional(Type.String({ description: 'A description of this field' })),
  display_name: Type.Optional(Type.String()),
  field_name: Type.String(),
  formula: Type.Optional(
    Type.String({ description: 'An excel-like formula for conditional logic' }),
  ),
  initialized: Type.Optional(Type.Boolean({ default: true })),
  is_library: Type.Optional(Type.Boolean({ default: false })),
  mandatory: Type.Optional(Type.Boolean({ default: true })),
  mandatory_if: Type.Optional(
    Type.Object({}, { description: 'A value to decide if mandatory based on other field' }),
  ),
  multiple: Type.Optional(Type.Boolean({ default: true })),
  options: Type.Optional(Type.Array(OptionModelSchema)),
  scope: Type.Optional(
    Type.Union([Type.Literal('document'), Type.Literal('page'), Type.Literal('section')], {
      examples: ['section'],
      default: 'section',
    }),
  ),
  type: Type.Optional(
    Type.Union(
      [
        Type.Literal('string'),
        Type.Literal('date'),
        Type.Literal('integer'),
        Type.Literal('float'),
        Type.Literal('currency'),
        Type.Literal('alphanumeric'),
        Type.Literal('national_identification_number_be'),
        Type.Literal('boolean'),
        Type.Literal('datetime'),
        Type.Literal('address'),
      ],
      { examples: ['string'], default: 'string' },
    ),
  ),
  visible: Type.Optional(Type.Boolean({ default: true })),
  visible_if: Type.Optional(Type.Object({}, { description: 'A value to decide if shown in UI' })),
})

export type LabelModel = Static<typeof LabelModelSchema>

export const SectionModelSchema = Type.Object({ name: Type.String(), page: Type.Integer() })

export type SectionModel = Static<typeof SectionModelSchema>

export const TableModelSchema = Type.Object({
  collapsed: Type.Optional(Type.Boolean()),
  columns: Type.Optional(Type.Array(LabelModelSchema)),
  contains_line_items: Type.Optional(Type.Boolean()),
  initialized: Type.Optional(Type.Boolean()),
  label: Type.Optional(Type.String()),
  scope: Type.Optional(
    Type.Union([Type.Literal('document'), Type.Literal('page'), Type.Literal('section')], {
      examples: ['section'],
      default: 'section',
    }),
  ),
})

export type TableModel = Static<typeof TableModelSchema>

export const FormatModelGetSchema = Type.Object({
  document_types: Type.Optional(Type.Array(DocumentTypeModelSchema)),
  id: Type.String(),
  labels: Type.Optional(Type.Array(LabelModelSchema)),
  name: Type.Optional(Type.String()),
  separators: Type.Optional(Type.Array(SectionModelSchema, { default: [] })),
  table_types: Type.Optional(Type.Array(TableModelSchema)),
})

export type FormatModelGet = Static<typeof FormatModelGetSchema>

export const FormatModelPatchSchema = Type.Object({
  display_name: Type.Optional(Type.String()),
  document_types: Type.Optional(Type.Array(DocumentTypeModelSchema)),
  labels: Type.Optional(Type.Array(LabelModelSchema)),
  name: Type.Optional(Type.String()),
  separators: Type.Optional(Type.Array(SectionModelSchema, { default: [] })),
  table_types: Type.Optional(Type.Array(TableModelSchema)),
})

export type FormatModelPatch = Static<typeof FormatModelPatchSchema>

export const FormatModelPostSchema = Type.Object({
  display_name: Type.Optional(Type.String()),
  document_types: Type.Optional(Type.Array(DocumentTypeModelSchema)),
  labels: Type.Array(LabelModelSchema),
  name: Type.String(),
  separators: Type.Optional(Type.Array(SectionModelSchema, { default: [] })),
  table_types: Type.Optional(Type.Array(TableModelSchema)),
})

export type FormatModelPost = Static<typeof FormatModelPostSchema>

export const InboxModelPostSchema = Type.Object({
  name: Type.String(),
  project: Type.String({
    pattern: '[A-z0-9]',
    minLength: 24,
    maxLength: 24,
    examples: ['abcdef123456789abcdef123'],
  }),
})

export type InboxModelPost = Static<typeof InboxModelPostSchema>

export const InboxModelGetSchema = Type.Intersect([
  InboxModelPostSchema,
  Type.Object({ id: Type.String() }),
])

export type InboxModelGet = Static<typeof InboxModelGetSchema>

export const InboxModelPatchSchema = Type.Object({
  name: Type.Optional(Type.String()),
  project: Type.Optional(
    Type.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      examples: ['abcdef123456789abcdef123'],
    }),
  ),
})

export type InboxModelPatch = Static<typeof InboxModelPatchSchema>

export const IntegrationModelGetSchema = Type.Object({
  type: Type.Optional(
    Type.Union(
      [
        Type.Literal('webhook'),
        Type.Literal('dropbox'),
        Type.Literal('office365'),
        Type.Literal('email'),
        Type.Literal('imap'),
        Type.Literal('sftp'),
        Type.Literal('smtp'),
        Type.Literal('service_bus'),
      ],
      { examples: ['webhook'] },
    ),
  ),
})

export type IntegrationModelGet = Static<typeof IntegrationModelGetSchema>

export const KeyValyePairSettingsModelSchema = Type.Object({
  classification_cutoff: Type.Optional(Type.Integer()),
  rule_config: Type.Optional(Type.Object({})),
  splitting_cutoff: Type.Optional(Type.Integer()),
  uer_pre_config: Type.Optional(Type.Object({})),
})

export type KeyValyePairSettingsModel = Static<typeof KeyValyePairSettingsModelSchema>

export const MetadataOptionsSchema = Type.Object({
  columns: Type.Optional(Type.Array(Type.String())),
  fields: Type.Optional(FieldsInMetadataSchema),
  include: Type.Optional(Type.Boolean({ default: false })),
  rename: Type.Optional(Type.Object({})),
})

export type MetadataOptions = Static<typeof MetadataOptionsSchema>

export const PermissionsModelSchema = Type.Object({
  create_dropbox_user: Type.Optional(Type.Boolean({ default: false })),
  create_inbox: Type.Optional(Type.Boolean({ default: false })),
  create_webhook: Type.Optional(Type.Boolean({ default: false })),
  de_escalate_document: Type.Optional(Type.Boolean({ default: false })),
  delete_tenant: Type.Optional(Type.Boolean({ default: false })),
  delete_webhook: Type.Optional(Type.Boolean({ default: false })),
  edit_backend_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_beats: Type.Optional(Type.Boolean({ default: false })),
  edit_dashboard_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_data_retention_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_flow_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_format_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_integration_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_integrations: Type.Optional(Type.Boolean({ default: false })),
  edit_predictor_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_reports: Type.Optional(Type.Boolean({ default: false })),
  edit_retention_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_review_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_roles: Type.Optional(Type.Boolean({ default: false })),
  edit_sampling_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_security_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_templates: Type.Optional(Type.Boolean({ default: false })),
  edit_thresholds_settings: Type.Optional(Type.Boolean({ default: false })),
  edit_translations: Type.Optional(Type.Boolean({ default: false })),
  edit_users: Type.Optional(Type.Boolean({ default: false })),
  escalate_document: Type.Optional(Type.Boolean({ default: false })),
  never_twice: Type.Optional(Type.Boolean({ default: false })),
  pick_next_escalated: Type.Optional(Type.Boolean({ default: false })),
  read_beats: Type.Optional(Type.Boolean({ default: false })),
  read_data_retention_settings: Type.Optional(Type.Boolean({ default: false })),
  read_feedback: Type.Optional(Type.Boolean({ default: false })),
  read_integrations: Type.Optional(Type.Boolean({ default: false })),
  read_release_notes: Type.Optional(Type.Boolean({ default: false })),
  read_reports: Type.Optional(Type.Boolean({ default: false })),
  read_thresholds_settings: Type.Optional(Type.Boolean({ default: false })),
  read_webhook: Type.Optional(Type.Boolean({ default: false })),
  reject_document: Type.Optional(Type.Boolean({ default: false })),
  release_lock: Type.Optional(Type.Boolean({ default: false })),
  review: Type.Optional(Type.Boolean({ default: false })),
  submit: Type.Optional(Type.Boolean({ default: false })),
  update_webhook: Type.Optional(Type.Boolean({ default: false })),
  upload: Type.Optional(Type.Boolean({ default: false })),
  versions: Type.Optional(Type.Boolean({ default: false })),
  view_api_keys: Type.Optional(Type.Boolean({ default: false })),
  view_list: Type.Optional(Type.Boolean({ default: false })),
  view_projects: Type.Optional(Type.Boolean({ default: false })),
  view_statistics: Type.Optional(Type.Boolean({ default: false })),
  view_templates: Type.Optional(Type.Boolean({ default: false })),
  write_feedback: Type.Optional(Type.Boolean({ default: false })),
  write_release_notes: Type.Optional(Type.Boolean({ default: false })),
})

export type PermissionsModel = Static<typeof PermissionsModelSchema>

export const TableExtractionSettingsModelSchema = Type.Object({
  field_settings: Type.Optional(FieldSettingsDictModelSchema),
})

export type TableExtractionSettingsModel = Static<typeof TableExtractionSettingsModelSchema>

export const PredictorSettingModelSchema = Type.Object({
  blacklist: Type.Optional(Type.Object({})),
  expected_values: Type.Optional(Type.Object({})),
  fallback: Type.Optional(Type.Object({})),
  key_value_pairs: Type.Optional(KeyValyePairSettingsModelSchema),
  table_extraction_settings: Type.Optional(TableExtractionSettingsModelSchema),
  whitelist: Type.Optional(Type.Object({})),
})

export type PredictorSettingModel = Static<typeof PredictorSettingModelSchema>

export const PredictorModelGetSchema = Type.Intersect([
  PredictorSettingModelSchema,
  Type.Object({ scope: Type.String() }),
])

export type PredictorModelGet = Static<typeof PredictorModelGetSchema>

export const ProjectModelPatchSchema = Type.Object({
  default_document_type: Type.Optional(
    Type.String({ description: 'This format is chosen as fallback' }),
  ),
  default_format: Type.Optional(Type.String({ description: 'This format is chosen as fallback' })),
  formats: Type.Optional(Type.Array(Type.String({ description: 'format IDs' }), { minItems: 1 })),
  name: Type.Optional(Type.String()),
  split_into_sections: Type.Optional(Type.Boolean()),
  sub_page_splitting: Type.Optional(Type.Boolean()),
  timeout: Type.Optional(Type.Integer({ examples: [10] })),
})

export type ProjectModelPatch = Static<typeof ProjectModelPatchSchema>

export const ProjectModelPostSchema = Type.Object({
  default_document_type: Type.Optional(
    Type.String({ description: 'This format is chosen as fallback' }),
  ),
  default_format: Type.Optional(Type.String({ description: 'This format is chosen as fallback' })),
  formats: Type.Array(Type.String({ description: 'format IDs' }), { minItems: 1 }),
  name: Type.String(),
  split_into_sections: Type.Optional(Type.Boolean({ default: true })),
  sub_page_splitting: Type.Optional(Type.Boolean({ default: false })),
  timeout: Type.Optional(Type.Integer({ examples: [10] })),
})

export type ProjectModelPost = Static<typeof ProjectModelPostSchema>

export const SimpleIncludeSchema = Type.Object({
  include: Type.Optional(Type.Boolean({ default: false })),
})

export type SimpleInclude = Static<typeof SimpleIncludeSchema>

export const ReportModelPostSchema = Type.Object({
  annotations: Type.Optional(AnnotationOptionsSchema),
  automation_blockers: Type.Optional(SimpleIncludeSchema),
  automation_score: Type.Optional(SimpleIncludeSchema),
  automation_what_if: Type.Optional(SimpleIncludeSchema),
  cover: Type.Optional(SimpleIncludeSchema),
  documents: Type.Optional(
    Type.Array(
      Type.String({
        pattern: '[A-z0-9]',
        minLength: 24,
        maxLength: 24,
        examples: ['abcdef123456789abcdef123'],
      }),
    ),
  ),
  elapse_time: Type.Optional(SimpleIncludeSchema),
  evaluations: Type.Optional(EvaluationsOptionsSchema),
  field_automation: Type.Optional(SimpleIncludeSchema),
  inboxes: Type.Optional(
    Type.Array(
      Type.String({
        pattern: '[A-z0-9]',
        minLength: 24,
        maxLength: 24,
        examples: ['abcdef123456789abcdef123'],
      }),
    ),
  ),
  lines: Type.Optional(SimpleIncludeSchema),
  metadata: Type.Optional(MetadataOptionsSchema),
  name: Type.Optional(Type.String()),
  page_classification: Type.Optional(SimpleIncludeSchema),
  projects: Type.Optional(
    Type.Array(
      Type.String({
        pattern: '[A-z0-9]',
        minLength: 24,
        maxLength: 24,
        examples: ['abcdef123456789abcdef123'],
      }),
    ),
  ),
  sections: Type.Optional(SimpleIncludeSchema),
  separator: Type.Optional(Type.String({ default: '|' })),
  sources: Type.Optional(
    Type.Array(
      Type.Union([Type.Literal('human'), Type.Literal('machine')], { examples: ['human'] }),
      { default: ['human', 'machine'] },
    ),
  ),
  text: Type.Optional(SimpleIncludeSchema),
  version_name: Type.Optional(Type.String()),
})

export type ReportModelPost = Static<typeof ReportModelPostSchema>

export const ReportModelFullGenerateSchema = Type.Intersect([
  ReportModelPostSchema,
  Type.Object({
    delivery_method: Type.Optional(
      Type.Union([Type.Literal('email'), Type.Literal('download')], {
        examples: ['email'],
        default: 'download',
      }),
    ),
    email: Type.Optional(Type.String()),
    end_date: Type.Optional(Type.String({ format: 'date-time' })),
    start_date: Type.Optional(Type.String({ format: 'date-time' })),
  }),
])

export type ReportModelFullGenerate = Static<typeof ReportModelFullGenerateSchema>

export const ReportModelGetSchema = Type.Intersect([
  ReportModelPostSchema,
  Type.Object({ id: Type.String() }),
])

export type ReportModelGet = Static<typeof ReportModelGetSchema>

export const ResetPasswordModelPostSchema = Type.Object({
  new_password: Type.Optional(Type.String({ description: "the new user's password" })),
  token: Type.Optional(Type.String({ description: 'the token to reset the password' })),
  user_name: Type.Optional(Type.String({ description: 'the username' })),
})

export type ResetPasswordModelPost = Static<typeof ResetPasswordModelPostSchema>

export const ReviewSettingsModelGetSchema = Type.Object({
  default_zoom: Type.Optional(Type.Object({})),
  first_toolbar: Type.Optional(Type.Object({})),
  lock_expiry: Type.Optional(Type.Object({})),
  review_options: Type.Optional(Type.Object({})),
  second_toolbar: Type.Optional(Type.Object({})),
})

export type ReviewSettingsModelGet = Static<typeof ReviewSettingsModelGetSchema>

export const ReviewSettingsModelPatchSchema = Type.Object({
  scope: Type.Optional(Type.String()),
  settings: Type.Optional(ReviewSettingsModelGetSchema),
})

export type ReviewSettingsModelPatch = Static<typeof ReviewSettingsModelPatchSchema>

export const RoleModelPostSchema = Type.Object({
  name: Type.String(),
  permissions: PermissionsModelSchema,
})

export type RoleModelPost = Static<typeof RoleModelPostSchema>

export const RoleModelGetSchema = Type.Intersect([
  RoleModelPostSchema,
  Type.Object({ id: Type.String() }),
])

export type RoleModelGet = Static<typeof RoleModelGetSchema>

export const RoleModelPatchSchema = Type.Object({
  name: Type.Optional(Type.String()),
  permissions: Type.Optional(PermissionsModelSchema),
})

export type RoleModelPatch = Static<typeof RoleModelPatchSchema>

export const RuleConfigModelSchema = Type.Object({ rule_config: Type.Optional(Type.Object({})) })

export type RuleConfigModel = Static<typeof RuleConfigModelSchema>

export const RuleConfigModelGetSchema = Type.Intersect([
  RuleConfigModelSchema,
  Type.Object({ scope: Type.String() }),
])

export type RuleConfigModelGet = Static<typeof RuleConfigModelGetSchema>

export const SamplingModelPatchSchema = Type.Object({
  auto_reject_FFR: Type.Optional(Type.Integer()),
  auto_submit_FFR: Type.Optional(Type.Integer()),
  second_pass_FFR: Type.Optional(Type.Integer()),
  second_pass_STP: Type.Optional(Type.Integer()),
})

export type SamplingModelPatch = Static<typeof SamplingModelPatchSchema>

export const SamplingModelGetSchema = Type.Intersect([
  SamplingModelPatchSchema,
  Type.Object({ scope: Type.String() }),
])

export type SamplingModelGet = Static<typeof SamplingModelGetSchema>

export const SectionAtomSchema = Type.Object({
  confidence: Type.Optional(Type.Integer()),
  document_type: Type.Optional(Type.String()),
  format: Type.Optional(
    Type.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      examples: ['abcdef123456789abcdef123'],
    }),
  ),
  page: Type.Integer(),
})

export type SectionAtom = Static<typeof SectionAtomSchema>

export const ThresholdModelSchema = Type.Object({
  annotations: Type.Optional(Type.Object({})),
  lines: Type.Optional(Type.Object({})),
  sections: Type.Optional(Type.Object({})),
})

export type ThresholdModel = Static<typeof ThresholdModelSchema>

export const SettingThresholdModelPatchSchema = Type.Object({
  thresholds: Type.Optional(ThresholdModelSchema),
})

export type SettingThresholdModelPatch = Static<typeof SettingThresholdModelPatchSchema>

export const SettingThresholdModelGetSchema = Type.Intersect([
  SettingThresholdModelPatchSchema,
  Type.Object({ scope: Type.Optional(Type.String({ default: '' })) }),
])

export type SettingThresholdModelGet = Static<typeof SettingThresholdModelGetSchema>

export const SsoConfigModelSchema = Type.Object({
  extra: Type.Optional(ExtraModelSchema),
  provider: Type.String({
    description:
      'usually your company name, only used for visualisation: log in as <provider> employee',
  }),
  type: Type.Optional(
    Type.Literal('saml', {
      description: 'Type of SSO integration, for now only SAML is supported',
      examples: ['saml'],
      default: 'saml',
    }),
  ),
  url: Type.Optional(
    Type.String({
      description: 'SAML-P sign-on endpoint',
      examples: ['https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2'],
    }),
  ),
})

export type SsoConfigModel = Static<typeof SsoConfigModelSchema>

export const SsoConfigModelGetSchema = Type.Object({
  extra: Type.Optional(ExtraModelSchema),
  id: Type.String(),
  provider: Type.String({
    description:
      'usually your company name, only used for visualisation: log in as <provider> employee',
  }),
  type: Type.Optional(
    Type.Literal('saml', {
      description: 'Type of SSO integration, for now only SAML is supported',
      examples: ['saml'],
      default: 'saml',
    }),
  ),
  url: Type.Optional(
    Type.String({
      description: 'SAML-P sign-on endpoint',
      examples: ['https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2'],
    }),
  ),
})

export type SsoConfigModelGet = Static<typeof SsoConfigModelGetSchema>

export const SsoModelSchema = Type.Object({
  token: Type.Optional(
    Type.String({ description: 'the access token (JWT for oauth or SAML response)' }),
  ),
  type: Type.Optional(
    Type.Union([Type.Literal('oauth'), Type.Literal('saml')], {
      description: 'the type of SSO token',
      examples: ['oauth'],
    }),
  ),
})

export type SsoModel = Static<typeof SsoModelSchema>

export const StatusDataPostSchema = Type.Object({
  escalate: Type.Optional(StateModelGetSchema),
  last_version: Type.Optional(Type.String()),
  lock: Type.Optional(StateModelGetSchema),
  opened_by: Type.Optional(StateModelGetSchema),
  reject: Type.Optional(StateModelGetSchema),
  status_data: Type.Optional(StatusDataModelSchema),
  submitted: Type.Optional(StateModelGetSchema),
  timings: Type.Optional(TimingsModelGetSchema),
})

export type StatusDataPost = Static<typeof StatusDataPostSchema>

export const ColumnBoundSchema = Type.Object({
  field_name: Type.Optional(Type.String()),
  x_bounds: Type.Optional(Type.Array(Type.Integer(), { minItems: 2, maxItems: 2 })),
})

export type ColumnBound = Static<typeof ColumnBoundSchema>

export const TableAnnotationPostSchema = Type.Object({
  bottom_right: Type.Optional(Type.Array(Type.Integer(), { minItems: 3, maxItems: 3 })),
  columns: Type.Optional(Type.Array(ColumnBoundSchema)),
  first_row_y_bounds: Type.Optional(Type.Array(Type.Integer(), { minItems: 2, maxItems: 2 })),
  header_bottom_y: Type.Optional(Type.Integer()),
  name: Type.Optional(Type.String()),
  top_left: Type.Optional(Type.Array(Type.Integer(), { minItems: 3, maxItems: 3 })),
})

export type TableAnnotationPost = Static<typeof TableAnnotationPostSchema>

export const TagFieldModelGetSchema = Type.Object({ tag_fields: Type.Optional(Type.Object({})) })

export type TagFieldModelGet = Static<typeof TagFieldModelGetSchema>

export const TenantModelGetSchema = Type.Object({ id: Type.String() })

export type TenantModelGet = Static<typeof TenantModelGetSchema>

export const TenantModelPatchSchema = Type.Object({
  code: Type.Optional(Type.Integer()),
  email: Type.Optional(Type.String()),
})

export type TenantModelPatch = Static<typeof TenantModelPatchSchema>

export const TokenModelBaseSchema = Type.Object({
  roles: Type.Optional(Type.Array(TokenRoleModelSchema, { description: 'the user roles' })),
  username: Type.String({ description: 'the user username' }),
})

export type TokenModelBase = Static<typeof TokenModelBaseSchema>

export const TokenReplyModelSchema = Type.Object({ authentication_token: Type.String() })

export type TokenReplyModel = Static<typeof TokenReplyModelSchema>

export const UserRoleModelSchema = Type.Object({
  document_id: Type.Optional(Type.String({ description: 'limited to a document' })),
  inbox: Type.Optional(
    Type.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      examples: ['abcdef123456789abcdef123'],
    }),
  ),
  role: Type.String({
    pattern: '[A-z0-9]',
    minLength: 24,
    maxLength: 24,
    examples: ['abcdef123456789abcdef123'],
  }),
})

export type UserRoleModel = Static<typeof UserRoleModelSchema>

export const UserModelGetSchema = Type.Object({
  active: Type.Boolean({ description: 'Inactive users have to reset their password first' }),
  confirmed_at: Type.Optional(Type.String({ format: 'date-time' })),
  id: Type.String(),
  roles: Type.Array(UserRoleModelSchema, { description: 'the user roles' }),
  username: Type.String({ description: 'the user username' }),
})

export type UserModelGet = Static<typeof UserModelGetSchema>

export const UserRoleModelPatchSchema = Type.Object({
  inbox: Type.Optional(
    Type.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      examples: ['abcdef123456789abcdef123'],
    }),
  ),
  role: Type.Optional(
    Type.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      examples: ['abcdef123456789abcdef123'],
    }),
  ),
})

export type UserRoleModelPatch = Static<typeof UserRoleModelPatchSchema>

export const UserModelPatchSchema = Type.Object({
  roles: Type.Optional(Type.Array(UserRoleModelPatchSchema, { description: 'the user roles' })),
  username: Type.Optional(Type.String({ description: 'the user username' })),
})

export type UserModelPatch = Static<typeof UserModelPatchSchema>

export const UserModelPostSchema = Type.Object({
  active: Type.Boolean({ description: 'Inactive users have to reset their password first' }),
  password: Type.Optional(Type.String({ description: 'the user password' })),
  roles: Type.Array(UserRoleModelSchema, { description: 'the user roles' }),
  username: Type.String({ description: 'the user username' }),
})

export type UserModelPost = Static<typeof UserModelPostSchema>

export const VersionCompareSchema = Type.Object({
  cmp_version_1: Type.String(),
  cmp_version_2: Type.String(),
  name: Type.String(),
})

export type VersionCompare = Static<typeof VersionCompareSchema>

export const AnnotationsSchema = Type.Object({
  string: Type.Optional(Type.Array(EvaluationAtomSchema)),
})

export type Annotations = Static<typeof AnnotationsSchema>

export const CellsSchema = Type.Object({ string: Type.Optional(EvaluationAtomSchema) })

export type Cells = Static<typeof CellsSchema>

export const LinesSchema = Type.Object({ string: Type.Optional(Type.Array(CellsSchema)) })

export type Lines = Static<typeof LinesSchema>

export const VersionPostSchema = Type.Object({
  annotations: Type.Optional(AnnotationsSchema),
  cmp_version: Type.Optional(Type.String()),
  evaluate: Type.Optional(Type.Boolean({ default: true })),
  lines: Type.Optional(LinesSchema),
  name: Type.Optional(Type.String()),
  sections: Type.Optional(Type.Array(SectionAtomSchema)),
})

export type VersionPost = Static<typeof VersionPostSchema>

export const WorkflowModelSchema = Type.Object({
  graph: Type.Optional(Type.Object({})),
  links: Type.Optional(Type.Object({})),
  nodes: Type.Optional(Type.Object({})),
})

export type WorkflowModel = Static<typeof WorkflowModelSchema>

export const DictionarySchema = Type.Object({})

export type Dictionary = Static<typeof DictionarySchema>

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
      schema: Type.Object({ file: Type.String({ description: 'File to handle' }) }),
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
