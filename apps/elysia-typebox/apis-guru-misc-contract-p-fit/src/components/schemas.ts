import { t } from 'elysia'

export const TokenRoleModelSchema = t.Object({
  document_id: t.Optional(t.String({ description: 'limited to a document' })),
  inbox: t.Optional(
    t.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      example: 'abcdef123456789abcdef123',
    }),
  ),
  role: t.String({
    pattern: '[A-z0-9]',
    minLength: 24,
    maxLength: 24,
    example: 'abcdef123456789abcdef123',
  }),
})

export const APIKeyModelSchema = t.Object({
  active: t.Boolean({ description: 'Is the API Key active or not' }),
  expire_at: t.Optional(t.Date({ description: 'The date at which the API Key will expire' })),
  roles: t.Optional(t.Array(TokenRoleModelSchema, { description: 'the user roles' })),
  token: t.String({ description: 'Token value' }),
  user: t.String({ description: 'Bearer user' }),
})

export const APIKeyRequestSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Is the API Key active or not' })),
    expire_at: t.Optional(t.Date({ description: 'Expiration date' })),
    roles: t.Array(TokenRoleModelSchema, { description: 'Roles to grant to this token bearer' }),
    user: t.String({ description: 'User to give to the bearer' }),
  },
  { additionalProperties: false },
)

export const FilterOIdModelDocSchema = t.Object({
  $oid: t.Optional(
    t.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      example: 'abcdef123456789abcdef123',
      description: 'Document ID',
    }),
  ),
})

export const FilterOIdModelSchema = t.Object({
  $oid: t.Optional(
    t.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      example: 'abcdef123456789abcdef123',
      description: 'Inbox ID',
    }),
  ),
})

export const FilterOIdListModelSchema = t.Object({ $in: t.Optional(t.Array(FilterOIdModelSchema)) })

export const FilterTimingsFieldModelSchema = t.Object({
  timeFrom: t.Optional(t.String()),
  timeTo: t.Optional(t.String()),
})

export const FilterTimeModelSchema = t.Object({
  $gt: t.Optional(t.Date()),
  $gte: t.Optional(t.Date()),
  $lt: t.Optional(t.Date()),
  $lte: t.Optional(t.Date()),
})

export const FilterTimingsModelSchema = t.Object({
  done_time: t.Optional(FilterTimeModelSchema),
  feedback_time: t.Optional(FilterTimeModelSchema),
  receive_time: t.Optional(FilterTimeModelSchema),
  review_start_time: t.Optional(FilterTimeModelSchema),
  start_time: t.Optional(FilterTimeModelSchema),
})

export const FilterModelSchema = t.Object({
  _id: t.Optional(FilterOIdModelDocSchema),
  inbox: t.Optional(FilterOIdListModelSchema),
  timing_fields: t.Optional(FilterTimingsFieldModelSchema),
  timings: t.Optional(FilterTimingsModelSchema),
})

export const AggregationPipelinePostSchema = t.Object({
  filter: t.Optional(FilterModelSchema),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'inbox', default: undefined },
    ),
  ),
})

export const AnnotationOptionsSchema = t.Object({
  add_text: t.Optional(t.Boolean({ default: false })),
  include: t.Optional(t.Boolean({ default: false })),
})

export const AuthModelSchema = t.Object({
  password: t.String({ description: 'the user password' }),
  username: t.String({ description: 'the user username' }),
})

export const ChangePasswordModelPostSchema = t.Object({
  new_password: t.Optional(t.String({ description: "the new user's password" })),
  old_password: t.Optional(t.String({ description: "the old user's password" })),
})

export const SequenceColumnsAtomModelSchema = t.Object({
  checked: t.Optional(t.Boolean()),
  field: t.Optional(t.String()),
  label: t.Optional(t.String()),
})

export const ColumnsHeadersSchema = t.Object({
  columns_headers: t.Optional(t.Array(SequenceColumnsAtomModelSchema)),
  inline_headers: t.Optional(t.Array(SequenceColumnsAtomModelSchema)),
})

export const RoutingAtomSchema = t.Object({
  and_conditions: t.Optional(t.Object({})),
  target: t.Optional(t.String()),
})

export const ConnectionModelPostSchema = t.Object({
  event: t.UnionEnum(
    ['document_predict', 'document_evaluate', 'document_text', 'document_split', 'document_delete'],
    { example: 'document_predict', default: undefined },
  ),
  integration: t.String({
    pattern: '[A-z0-9]',
    minLength: 24,
    maxLength: 24,
    example: 'abcdef123456789abcdef123',
  }),
  routing: t.Optional(t.Array(RoutingAtomSchema)),
  scope: t.Optional(
    t.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      example: 'abcdef123456789abcdef123',
    }),
  ),
  what: t.UnionEnum(['original', 'reply_to', 'ready', 'submit'], {
    example: 'original',
    default: undefined,
  }),
})

export const ConnectionModelGetSchema = t.Intersect([
  ConnectionModelPostSchema,
  t.Object({ id: t.String() }),
])

export const CustomAtomSchema = t.Object({})

export const ExcelAtomSchema = t.Object({
  add_automation_blockers: t.Optional(t.Boolean({ example: false })),
  add_confidence: t.Optional(t.Boolean({ example: false })),
  add_text: t.Optional(t.Boolean({ example: true })),
  enable_key_value: t.Boolean({ example: false }),
  multiple_value_separator: t.Optional(t.String({ minLength: 1, maxLength: 1, example: ';' })),
})

export const FilterAtomSchema = t.Object({
  end_date: t.Optional(t.Date()),
  list: t.Optional(t.Array(t.String())),
  start_date: t.Optional(t.Date()),
  type: t.UnionEnum(['project', 'inbox', 'document'], { example: 'project', default: undefined }),
})

export const CustomOutputPostSchema = t.Object({
  custom: t.Optional(CustomAtomSchema),
  excel: t.Optional(ExcelAtomSchema),
  filter: t.Optional(FilterAtomSchema),
})

export const DashboardSettingsModelGetSchema = t.Object({
  autolearning: t.Optional(t.Boolean()),
  dashboard_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  default_date_range: t.Optional(t.Object({})),
  default_inbox_size: t.Optional(t.Object({})),
  default_inbox_sorting: t.Optional(t.Object({})),
  flexible_filters: t.Optional(t.Array(t.Object({}))),
  navigation_menu: t.Optional(t.Object({})),
  process_unreadable: t.Optional(t.Boolean()),
  sequence_columns_of_inbox: t.Optional(ColumnsHeadersSchema),
  show_digital_annotations: t.Optional(t.Boolean()),
  show_filters: t.Optional(t.Object({})),
  show_inbox_actions: t.Optional(t.Object({})),
  studio_format_options: t.Optional(t.Object({})),
  upload_options: t.Optional(t.Object({})),
  welcome_counters: t.Optional(t.Boolean()),
  welcome_counters_options: t.Optional(t.Object({})),
})

export const DashboardSettingsModelPatchSchema = t.Object({
  scope: t.Optional(t.String()),
  settings: t.Optional(DashboardSettingsModelGetSchema),
})

export const DataRetentionAtomModelSchema = t.Object({
  age: t.Optional(t.Integer({ maximum: 9007199254740991, example: 30, default: -1 })),
  how: t.Optional(t.UnionEnum(['FULL', 'SOURCE_FILES'], { example: 'FULL', default: 'FULL' })),
  what: t.Optional(t.UnionEnum(['ALL', 'DONE'], { example: 'ALL', default: 'ALL' })),
})

export const ScopeModelSchema = t.Object({
  id: t.Optional(t.String()),
  level: t.Optional(t.String()),
})

export const DataRetentionModelSchema = t.Object({
  scope: t.Optional(ScopeModelSchema),
  settings: t.Optional(t.Array(DataRetentionAtomModelSchema)),
})

export const DataRetentionModelPatchSchema = t.Object({
  settings: t.Optional(t.Array(DataRetentionAtomModelSchema)),
})

export const DocumentIdsSchema = t.Object({
  document_ids: t.Optional(t.Array(t.String({ example: 'abcdef123456789abcdef123' }))),
})

export const StateModelGetSchema = t.Object({
  by: t.Optional(
    t.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      example: 'abcdef123456789abcdef123',
    }),
  ),
  since: t.Optional(t.Date()),
  value: t.Optional(t.Boolean()),
})

export const FileModelGetSchema = t.Object({
  embedded_attachment: t.Optional(t.Boolean()),
  filehash: t.Optional(t.String()),
  filename: t.Optional(t.String()),
  leaf: t.Optional(t.Boolean()),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  page_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const StatusDataModelSchema = t.Object({
  archived: t.Optional(t.Boolean()),
  data: t.Optional(t.Boolean()),
  escalate: t.Optional(t.Boolean()),
  feedback: t.Optional(t.Boolean()),
  lock: t.Optional(t.Boolean()),
  ready_accepted: t.Optional(t.Boolean()),
  ready_attempts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  reject: t.Optional(t.Boolean()),
  reject_accepted: t.Optional(t.Boolean()),
  reject_attempts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sampling: t.Optional(t.Boolean()),
  submit_accepted: t.Optional(t.Boolean()),
  submit_attempts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  success: t.Optional(t.Boolean()),
})

export const TimingsModelGetSchema = t.Object({
  done_time: t.Optional(t.Date()),
  feedback_time: t.Optional(t.Date()),
  processing_period: t.Optional(t.Number()),
  receive_time: t.Optional(t.Date()),
  start_time: t.Optional(t.Date()),
  submit_time: t.Optional(t.Date()),
})

export const DocumentModelGetSchema = t.Object({
  escalate: t.Optional(StateModelGetSchema),
  feedback: t.Optional(t.Object({})),
  files: t.Optional(t.Array(FileModelGetSchema)),
  flag_for_review: t.Optional(t.Boolean()),
  id: t.String(),
  inbox: t.String({
    pattern: '[A-z0-9]',
    minLength: 24,
    maxLength: 24,
    example: 'abcdef123456789abcdef123',
  }),
  last_version: t.Optional(t.String()),
  lock: t.Optional(StateModelGetSchema),
  meta_information: t.Optional(t.Object({})),
  opened_by: t.Optional(t.Array(StateModelGetSchema)),
  original_filename: t.String(),
  page_count: t.Integer({ maximum: 9007199254740991 }),
  prediction: t.Optional(t.Object({})),
  reject: t.Optional(StateModelGetSchema),
  status_data: t.Optional(StatusDataModelSchema),
  submitted: t.Optional(StateModelGetSchema),
  timings: t.Optional(TimingsModelGetSchema),
  usage_data: t.Optional(t.Object({})),
  versions: t.Optional(t.Array(t.Object({}))),
})

export const DocumentModelPaginatedSchema = t.Object({
  page: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Current page number' })),
  per_page: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
  ),
  results: t.Optional(t.Array(DocumentModelGetSchema)),
  total: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Total number of results' }),
  ),
})

export const DocumentTypeModelSchema = t.Object({
  display_name: t.Optional(t.String()),
  field_name: t.String(),
})

export const DocumentTypeModelGetSchema = t.Object({
  document_types: t.Optional(t.Array(DocumentTypeModelSchema)),
})

export const EnrichmentModelPostSchema = t.Object({})

export const EvaluationAtomSchema = t.Object({
  gold: t.String(),
  text: t.String(),
  textual_coord: t.Array(t.Integer({ maximum: 9007199254740991 }), { minItems: 6, maxItems: 6 }),
  visual_coord: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { minItems: 6, maxItems: 6 }),
  ),
})

export const EvaluationsOptionsSchema = t.Object({
  additional_column: t.Optional(t.String()),
  include: t.Optional(t.Boolean({ default: false })),
})

export const ExtraModelSchema = t.Object({
  entity_id: t.Optional(
    t.String({
      example: 'spn:d6b4feb1-a0bb-408a-b813-6e4eba3e5fef',
      description: 'your entity id',
    }),
  ),
  specification_url: t.Optional(
    t.String({
      example:
        'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/federationmetadata/2007-06/federationmetadata.xml',
      description: 'Federation metadata document',
    }),
  ),
})

export const SpanDictModelSchema = t.Object({ '*': t.Optional(t.Record(t.String(), t.String())) })

export const FieldSettingsModelSchema = t.Object({
  default_value: t.Optional(t.String()),
  expected_pattern: t.Optional(t.String()),
  nested_field_patterns: t.Optional(SpanDictModelSchema),
  override_default_patterns: t.Optional(t.Boolean()),
})

export const FieldSettingsDictModelSchema = t.Object({
  '*': t.Optional(t.Record(t.String(), FieldSettingsModelSchema)),
})

export const FieldsInMetadataSchema = t.Object({
  annotations: t.Optional(t.Array(t.String())),
  lines: t.Optional(t.Array(t.String())),
  meta_information: t.Optional(t.Array(t.String())),
})

export const OptionModelSchema = t.Object({
  active: t.Boolean(),
  display_name: t.Optional(t.String()),
  name: t.String(),
})

export const LabelModelSchema = t.Object({
  category: t.Optional(
    t.UnionEnum(['annotation', 'tag', 'separator', 'computed'], {
      example: 'annotation',
      default: 'annotation',
    }),
  ),
  count_in_evaluation: t.Optional(
    t.Boolean({
      description: 'A flag that determines whether to count this field for evaluation',
      default: true,
    }),
  ),
  description: t.Optional(t.String({ description: 'A description of this field' })),
  display_name: t.Optional(t.String()),
  field_name: t.String(),
  formula: t.Optional(t.String({ description: 'An excel-like formula for conditional logic' })),
  initialized: t.Optional(t.Boolean({ default: true })),
  is_library: t.Optional(t.Boolean({ default: false })),
  mandatory: t.Optional(t.Boolean({ default: true })),
  mandatory_if: t.Optional(
    t.Object({}, { description: 'A value to decide if mandatory based on other field' }),
  ),
  multiple: t.Optional(t.Boolean({ default: true })),
  options: t.Optional(t.Array(OptionModelSchema)),
  scope: t.Optional(
    t.UnionEnum(['document', 'page', 'section'], { example: 'section', default: 'section' }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'string', default: 'string' },
    ),
  ),
  visible: t.Optional(t.Boolean({ default: true })),
  visible_if: t.Optional(t.Object({}, { description: 'A value to decide if shown in UI' })),
})

export const SectionModelSchema = t.Object({
  name: t.String(),
  page: t.Integer({ maximum: 9007199254740991 }),
})

export const TableModelSchema = t.Object({
  collapsed: t.Optional(t.Boolean()),
  columns: t.Optional(t.Array(LabelModelSchema)),
  contains_line_items: t.Optional(t.Boolean()),
  initialized: t.Optional(t.Boolean()),
  label: t.Optional(t.String()),
  scope: t.Optional(
    t.UnionEnum(['document', 'page', 'section'], { example: 'section', default: 'section' }),
  ),
})

export const FormatModelGetSchema = t.Object({
  document_types: t.Optional(t.Array(DocumentTypeModelSchema)),
  id: t.String(),
  labels: t.Optional(t.Array(LabelModelSchema)),
  name: t.Optional(t.String()),
  separators: t.Optional(t.Array(SectionModelSchema, { default: [] })),
  table_types: t.Optional(t.Array(TableModelSchema)),
})

export const FormatModelPatchSchema = t.Object({
  display_name: t.Optional(t.String()),
  document_types: t.Optional(t.Array(DocumentTypeModelSchema)),
  labels: t.Optional(t.Array(LabelModelSchema)),
  name: t.Optional(t.String()),
  separators: t.Optional(t.Array(SectionModelSchema, { default: [] })),
  table_types: t.Optional(t.Array(TableModelSchema)),
})

export const FormatModelPostSchema = t.Object({
  display_name: t.Optional(t.String()),
  document_types: t.Optional(t.Array(DocumentTypeModelSchema)),
  labels: t.Array(LabelModelSchema),
  name: t.String(),
  separators: t.Optional(t.Array(SectionModelSchema, { default: [] })),
  table_types: t.Optional(t.Array(TableModelSchema)),
})

export const InboxModelPostSchema = t.Object({
  name: t.String(),
  project: t.String({
    pattern: '[A-z0-9]',
    minLength: 24,
    maxLength: 24,
    example: 'abcdef123456789abcdef123',
  }),
})

export const InboxModelGetSchema = t.Intersect([InboxModelPostSchema, t.Object({ id: t.String() })])

export const InboxModelPatchSchema = t.Object({
  name: t.Optional(t.String()),
  project: t.Optional(
    t.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      example: 'abcdef123456789abcdef123',
    }),
  ),
})

export const IntegrationModelGetSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(
      ['webhook', 'dropbox', 'office365', 'email', 'imap', 'sftp', 'smtp', 'service_bus'],
      { example: 'webhook', default: undefined },
    ),
  ),
})

export const KeyValyePairSettingsModelSchema = t.Object({
  classification_cutoff: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rule_config: t.Optional(t.Object({})),
  splitting_cutoff: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uer_pre_config: t.Optional(t.Object({})),
})

export const MetadataOptionsSchema = t.Object({
  columns: t.Optional(t.Array(t.String())),
  fields: t.Optional(FieldsInMetadataSchema),
  include: t.Optional(t.Boolean({ default: false })),
  rename: t.Optional(t.Object({})),
})

export const PermissionsModelSchema = t.Object({
  create_dropbox_user: t.Optional(t.Boolean({ default: false })),
  create_inbox: t.Optional(t.Boolean({ default: false })),
  create_webhook: t.Optional(t.Boolean({ default: false })),
  de_escalate_document: t.Optional(t.Boolean({ default: false })),
  delete_tenant: t.Optional(t.Boolean({ default: false })),
  delete_webhook: t.Optional(t.Boolean({ default: false })),
  edit_backend_settings: t.Optional(t.Boolean({ default: false })),
  edit_beats: t.Optional(t.Boolean({ default: false })),
  edit_dashboard_settings: t.Optional(t.Boolean({ default: false })),
  edit_data_retention_settings: t.Optional(t.Boolean({ default: false })),
  edit_flow_settings: t.Optional(t.Boolean({ default: false })),
  edit_format_settings: t.Optional(t.Boolean({ default: false })),
  edit_integration_settings: t.Optional(t.Boolean({ default: false })),
  edit_integrations: t.Optional(t.Boolean({ default: false })),
  edit_predictor_settings: t.Optional(t.Boolean({ default: false })),
  edit_reports: t.Optional(t.Boolean({ default: false })),
  edit_retention_settings: t.Optional(t.Boolean({ default: false })),
  edit_review_settings: t.Optional(t.Boolean({ default: false })),
  edit_roles: t.Optional(t.Boolean({ default: false })),
  edit_sampling_settings: t.Optional(t.Boolean({ default: false })),
  edit_security_settings: t.Optional(t.Boolean({ default: false })),
  edit_templates: t.Optional(t.Boolean({ default: false })),
  edit_thresholds_settings: t.Optional(t.Boolean({ default: false })),
  edit_translations: t.Optional(t.Boolean({ default: false })),
  edit_users: t.Optional(t.Boolean({ default: false })),
  escalate_document: t.Optional(t.Boolean({ default: false })),
  never_twice: t.Optional(t.Boolean({ default: false })),
  pick_next_escalated: t.Optional(t.Boolean({ default: false })),
  read_beats: t.Optional(t.Boolean({ default: false })),
  read_data_retention_settings: t.Optional(t.Boolean({ default: false })),
  read_feedback: t.Optional(t.Boolean({ default: false })),
  read_integrations: t.Optional(t.Boolean({ default: false })),
  read_release_notes: t.Optional(t.Boolean({ default: false })),
  read_reports: t.Optional(t.Boolean({ default: false })),
  read_thresholds_settings: t.Optional(t.Boolean({ default: false })),
  read_webhook: t.Optional(t.Boolean({ default: false })),
  reject_document: t.Optional(t.Boolean({ default: false })),
  release_lock: t.Optional(t.Boolean({ default: false })),
  review: t.Optional(t.Boolean({ default: false })),
  submit: t.Optional(t.Boolean({ default: false })),
  update_webhook: t.Optional(t.Boolean({ default: false })),
  upload: t.Optional(t.Boolean({ default: false })),
  versions: t.Optional(t.Boolean({ default: false })),
  view_api_keys: t.Optional(t.Boolean({ default: false })),
  view_list: t.Optional(t.Boolean({ default: false })),
  view_projects: t.Optional(t.Boolean({ default: false })),
  view_statistics: t.Optional(t.Boolean({ default: false })),
  view_templates: t.Optional(t.Boolean({ default: false })),
  write_feedback: t.Optional(t.Boolean({ default: false })),
  write_release_notes: t.Optional(t.Boolean({ default: false })),
})

export const TableExtractionSettingsModelSchema = t.Object({
  field_settings: t.Optional(FieldSettingsDictModelSchema),
})

export const PredictorSettingModelSchema = t.Object({
  blacklist: t.Optional(t.Object({})),
  expected_values: t.Optional(t.Object({})),
  fallback: t.Optional(t.Object({})),
  key_value_pairs: t.Optional(KeyValyePairSettingsModelSchema),
  table_extraction_settings: t.Optional(TableExtractionSettingsModelSchema),
  whitelist: t.Optional(t.Object({})),
})

export const PredictorModelGetSchema = t.Intersect([
  PredictorSettingModelSchema,
  t.Object({ scope: t.String() }),
])

export const ProjectModelPatchSchema = t.Object({
  default_document_type: t.Optional(t.String({ description: 'This format is chosen as fallback' })),
  default_format: t.Optional(t.String({ description: 'This format is chosen as fallback' })),
  formats: t.Optional(t.Array(t.String({ description: 'format IDs' }), { minItems: 1 })),
  name: t.Optional(t.String()),
  split_into_sections: t.Optional(t.Boolean()),
  sub_page_splitting: t.Optional(t.Boolean()),
  timeout: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
})

export const ProjectModelPostSchema = t.Object({
  default_document_type: t.Optional(t.String({ description: 'This format is chosen as fallback' })),
  default_format: t.Optional(t.String({ description: 'This format is chosen as fallback' })),
  formats: t.Array(t.String({ description: 'format IDs' }), { minItems: 1 }),
  name: t.String(),
  split_into_sections: t.Boolean({ default: true }),
  sub_page_splitting: t.Boolean({ default: false }),
  timeout: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
})

export const SimpleIncludeSchema = t.Object({ include: t.Optional(t.Boolean({ default: false })) })

export const ReportModelPostSchema = t.Object({
  annotations: t.Optional(AnnotationOptionsSchema),
  automation_blockers: t.Optional(SimpleIncludeSchema),
  automation_score: t.Optional(SimpleIncludeSchema),
  automation_what_if: t.Optional(SimpleIncludeSchema),
  cover: t.Optional(SimpleIncludeSchema),
  documents: t.Optional(
    t.Array(
      t.String({
        pattern: '[A-z0-9]',
        minLength: 24,
        maxLength: 24,
        example: 'abcdef123456789abcdef123',
      }),
    ),
  ),
  elapse_time: t.Optional(SimpleIncludeSchema),
  evaluations: t.Optional(EvaluationsOptionsSchema),
  field_automation: t.Optional(SimpleIncludeSchema),
  inboxes: t.Optional(
    t.Array(
      t.String({
        pattern: '[A-z0-9]',
        minLength: 24,
        maxLength: 24,
        example: 'abcdef123456789abcdef123',
      }),
    ),
  ),
  lines: t.Optional(SimpleIncludeSchema),
  metadata: t.Optional(MetadataOptionsSchema),
  name: t.Optional(t.String()),
  page_classification: t.Optional(SimpleIncludeSchema),
  projects: t.Optional(
    t.Array(
      t.String({
        pattern: '[A-z0-9]',
        minLength: 24,
        maxLength: 24,
        example: 'abcdef123456789abcdef123',
      }),
    ),
  ),
  sections: t.Optional(SimpleIncludeSchema),
  separator: t.Optional(t.String({ default: '|' })),
  sources: t.Optional(
    t.Array(t.UnionEnum(['human', 'machine'], { example: 'human', default: undefined }), {
      default: ['human', 'machine'],
    }),
  ),
  text: t.Optional(SimpleIncludeSchema),
  version_name: t.Optional(t.String()),
})

export const ReportModelFullGenerateSchema = t.Intersect([
  ReportModelPostSchema,
  t.Object({
    delivery_method: t.Optional(
      t.UnionEnum(['email', 'download'], { example: 'email', default: 'download' }),
    ),
    email: t.Optional(t.String()),
    end_date: t.Optional(t.Date()),
    start_date: t.Optional(t.Date()),
  }),
])

export const ReportModelGetSchema = t.Intersect([
  ReportModelPostSchema,
  t.Object({ id: t.String() }),
])

export const ResetPasswordModelPostSchema = t.Object({
  new_password: t.Optional(t.String({ description: "the new user's password" })),
  token: t.Optional(t.String({ description: 'the token to reset the password' })),
  user_name: t.Optional(t.String({ description: 'the username' })),
})

export const ReviewSettingsModelGetSchema = t.Object({
  default_zoom: t.Optional(t.Object({})),
  first_toolbar: t.Optional(t.Object({})),
  lock_expiry: t.Optional(t.Object({})),
  review_options: t.Optional(t.Object({})),
  second_toolbar: t.Optional(t.Object({})),
})

export const ReviewSettingsModelPatchSchema = t.Object({
  scope: t.Optional(t.String()),
  settings: t.Optional(ReviewSettingsModelGetSchema),
})

export const RoleModelPostSchema = t.Object({
  name: t.String(),
  permissions: PermissionsModelSchema,
})

export const RoleModelGetSchema = t.Intersect([RoleModelPostSchema, t.Object({ id: t.String() })])

export const RoleModelPatchSchema = t.Object({
  name: t.Optional(t.String()),
  permissions: t.Optional(PermissionsModelSchema),
})

export const RuleConfigModelSchema = t.Object({ rule_config: t.Optional(t.Object({})) })

export const RuleConfigModelGetSchema = t.Intersect([
  RuleConfigModelSchema,
  t.Object({ scope: t.String() }),
])

export const SamplingModelPatchSchema = t.Object({
  auto_reject_FFR: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  auto_submit_FFR: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  second_pass_FFR: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  second_pass_STP: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SamplingModelGetSchema = t.Intersect([
  SamplingModelPatchSchema,
  t.Object({ scope: t.String() }),
])

export const SectionAtomSchema = t.Object({
  confidence: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  document_type: t.Optional(t.String()),
  format: t.Optional(
    t.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      example: 'abcdef123456789abcdef123',
    }),
  ),
  page: t.Integer({ maximum: 9007199254740991 }),
})

export const ThresholdModelSchema = t.Object({
  annotations: t.Optional(t.Object({})),
  lines: t.Optional(t.Object({})),
  sections: t.Optional(t.Object({})),
})

export const SettingThresholdModelPatchSchema = t.Object({
  thresholds: t.Optional(ThresholdModelSchema),
})

export const SettingThresholdModelGetSchema = t.Intersect([
  SettingThresholdModelPatchSchema,
  t.Object({ scope: t.Optional(t.String({ default: '' })) }),
])

export const SsoConfigModelSchema = t.Object({
  extra: t.Optional(ExtraModelSchema),
  provider: t.String({
    description:
      'usually your company name, only used for visualisation: log in as <provider> employee',
  }),
  type: t.Optional(
    t.Literal('saml', {
      example: 'saml',
      description: 'Type of SSO integration, for now only SAML is supported',
      default: 'saml',
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2',
      description: 'SAML-P sign-on endpoint',
    }),
  ),
})

export const SsoConfigModelGetSchema = t.Object({
  extra: t.Optional(ExtraModelSchema),
  id: t.String(),
  provider: t.String({
    description:
      'usually your company name, only used for visualisation: log in as <provider> employee',
  }),
  type: t.Optional(
    t.Literal('saml', {
      example: 'saml',
      description: 'Type of SSO integration, for now only SAML is supported',
      default: 'saml',
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2',
      description: 'SAML-P sign-on endpoint',
    }),
  ),
})

export const SsoModelSchema = t.Object({
  token: t.Optional(t.String({ description: 'the access token (JWT for oauth or SAML response)' })),
  type: t.Optional(
    t.UnionEnum(['oauth', 'saml'], {
      example: 'oauth',
      description: 'the type of SSO token',
      default: undefined,
    }),
  ),
})

export const StatusDataPostSchema = t.Object({
  escalate: t.Optional(StateModelGetSchema),
  last_version: t.Optional(t.String()),
  lock: t.Optional(StateModelGetSchema),
  opened_by: t.Optional(StateModelGetSchema),
  reject: t.Optional(StateModelGetSchema),
  status_data: t.Optional(StatusDataModelSchema),
  submitted: t.Optional(StateModelGetSchema),
  timings: t.Optional(TimingsModelGetSchema),
})

export const ColumnBoundSchema = t.Object({
  field_name: t.Optional(t.String()),
  x_bounds: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { minItems: 2, maxItems: 2 }),
  ),
})

export const TableAnnotationPostSchema = t.Object({
  bottom_right: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { minItems: 3, maxItems: 3 }),
  ),
  columns: t.Optional(t.Array(ColumnBoundSchema)),
  first_row_y_bounds: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { minItems: 2, maxItems: 2 }),
  ),
  header_bottom_y: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  top_left: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), { minItems: 3, maxItems: 3 }),
  ),
})

export const TagFieldModelGetSchema = t.Object({ tag_fields: t.Optional(t.Object({})) })

export const TenantModelGetSchema = t.Object({ id: t.String() })

export const TenantModelPatchSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  email: t.Optional(t.String()),
})

export const TokenModelBaseSchema = t.Object({
  roles: t.Optional(t.Array(TokenRoleModelSchema, { description: 'the user roles' })),
  username: t.String({ description: 'the user username' }),
})

export const TokenReplyModelSchema = t.Object({ authentication_token: t.String() })

export const UserRoleModelSchema = t.Object({
  document_id: t.Optional(t.String({ description: 'limited to a document' })),
  inbox: t.Optional(
    t.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      example: 'abcdef123456789abcdef123',
    }),
  ),
  role: t.String({
    pattern: '[A-z0-9]',
    minLength: 24,
    maxLength: 24,
    example: 'abcdef123456789abcdef123',
  }),
})

export const UserModelGetSchema = t.Object({
  active: t.Boolean({ description: 'Inactive users have to reset their password first' }),
  confirmed_at: t.Optional(t.Date()),
  id: t.String(),
  roles: t.Array(UserRoleModelSchema, { description: 'the user roles' }),
  username: t.String({ description: 'the user username' }),
})

export const UserRoleModelPatchSchema = t.Object({
  inbox: t.Optional(
    t.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      example: 'abcdef123456789abcdef123',
    }),
  ),
  role: t.Optional(
    t.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      example: 'abcdef123456789abcdef123',
    }),
  ),
})

export const UserModelPatchSchema = t.Object({
  roles: t.Optional(t.Array(UserRoleModelPatchSchema, { description: 'the user roles' })),
  username: t.Optional(t.String({ description: 'the user username' })),
})

export const UserModelPostSchema = t.Object({
  active: t.Boolean({ description: 'Inactive users have to reset their password first' }),
  password: t.Optional(t.String({ description: 'the user password' })),
  roles: t.Array(UserRoleModelSchema, { description: 'the user roles' }),
  username: t.String({ description: 'the user username' }),
})

export const VersionCompareSchema = t.Object({
  cmp_version_1: t.String(),
  cmp_version_2: t.String(),
  name: t.String(),
})

export const AnnotationsSchema = t.Object({ string: t.Optional(t.Array(EvaluationAtomSchema)) })

export const CellsSchema = t.Object({ string: t.Optional(EvaluationAtomSchema) })

export const LinesSchema = t.Object({ string: t.Optional(t.Array(CellsSchema)) })

export const VersionPostSchema = t.Object({
  annotations: t.Optional(AnnotationsSchema),
  cmp_version: t.Optional(t.String()),
  evaluate: t.Optional(t.Boolean({ default: true })),
  lines: t.Optional(LinesSchema),
  name: t.Optional(t.String()),
  sections: t.Optional(t.Array(SectionAtomSchema)),
})

export const WorkflowModelSchema = t.Object({
  graph: t.Optional(t.Object({})),
  links: t.Optional(t.Object({})),
  nodes: t.Optional(t.Object({})),
})

export const DictionarySchema = t.Object({})
