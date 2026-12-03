import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TokenRoleModelSchema = z.object({
  document_id: z.string().meta({ description: 'limited to a document' }).exactOptional(),
  inbox: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] })
    .exactOptional(),
  role: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] }),
})

export type TokenRoleModel = z.infer<typeof TokenRoleModelSchema>

export const APIKeyModelSchema = z.object({
  active: z.boolean().meta({ description: 'Is the API Key active or not' }),
  expire_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date at which the API Key will expire' })
    .exactOptional(),
  roles: z.array(TokenRoleModelSchema).meta({ description: 'the user roles' }).exactOptional(),
  token: z.string().meta({ description: 'Token value' }),
  user: z.string().meta({ description: 'Bearer user' }),
})

export type APIKeyModel = z.infer<typeof APIKeyModelSchema>

export const APIKeyRequestSchema = z.strictObject({
  active: z.boolean().meta({ description: 'Is the API Key active or not' }).exactOptional(),
  expire_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Expiration date' })
    .exactOptional(),
  roles: z.array(TokenRoleModelSchema).meta({ description: 'Roles to grant to this token bearer' }),
  user: z.string().meta({ description: 'User to give to the bearer' }),
})

export type APIKeyRequest = z.infer<typeof APIKeyRequestSchema>

export const FilterOIdModelDocSchema = z.object({
  $oid: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ description: 'Document ID', examples: ['abcdef123456789abcdef123'] })
    .exactOptional(),
})

export type FilterOIdModelDoc = z.infer<typeof FilterOIdModelDocSchema>

export const FilterOIdModelSchema = z.object({
  $oid: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ description: 'Inbox ID', examples: ['abcdef123456789abcdef123'] })
    .exactOptional(),
})

export type FilterOIdModel = z.infer<typeof FilterOIdModelSchema>

export const FilterOIdListModelSchema = z.object({
  $in: z.array(FilterOIdModelSchema).exactOptional(),
})

export type FilterOIdListModel = z.infer<typeof FilterOIdListModelSchema>

export const FilterTimingsFieldModelSchema = z.object({
  timeFrom: z.string().exactOptional(),
  timeTo: z.string().exactOptional(),
})

export type FilterTimingsFieldModel = z.infer<typeof FilterTimingsFieldModelSchema>

export const FilterTimeModelSchema = z.object({
  $gt: z.iso.datetime({ offset: true }).exactOptional(),
  $gte: z.iso.datetime({ offset: true }).exactOptional(),
  $lt: z.iso.datetime({ offset: true }).exactOptional(),
  $lte: z.iso.datetime({ offset: true }).exactOptional(),
})

export type FilterTimeModel = z.infer<typeof FilterTimeModelSchema>

export const FilterTimingsModelSchema = z.object({
  done_time: FilterTimeModelSchema.exactOptional(),
  feedback_time: FilterTimeModelSchema.exactOptional(),
  receive_time: FilterTimeModelSchema.exactOptional(),
  review_start_time: FilterTimeModelSchema.exactOptional(),
  start_time: FilterTimeModelSchema.exactOptional(),
})

export type FilterTimingsModel = z.infer<typeof FilterTimingsModelSchema>

export const FilterModelSchema = z.object({
  _id: FilterOIdModelDocSchema.exactOptional(),
  inbox: FilterOIdListModelSchema.exactOptional(),
  timing_fields: FilterTimingsFieldModelSchema.exactOptional(),
  timings: FilterTimingsModelSchema.exactOptional(),
})

export type FilterModel = z.infer<typeof FilterModelSchema>

export const AggregationPipelinePostSchema = z.object({
  filter: FilterModelSchema.exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ examples: ['inbox'] })
    .exactOptional(),
})

export type AggregationPipelinePost = z.infer<typeof AggregationPipelinePostSchema>

export const AnnotationOptionsSchema = z.object({
  add_text: z.boolean().default(false).exactOptional(),
  include: z.boolean().default(false).exactOptional(),
})

export type AnnotationOptions = z.infer<typeof AnnotationOptionsSchema>

export const AuthModelSchema = z.object({
  password: z.string().meta({ description: 'the user password' }),
  username: z.string().meta({ description: 'the user username' }),
})

export type AuthModel = z.infer<typeof AuthModelSchema>

export const ChangePasswordModelPostSchema = z.object({
  new_password: z.string().meta({ description: "the new user's password" }).exactOptional(),
  old_password: z.string().meta({ description: "the old user's password" }).exactOptional(),
})

export type ChangePasswordModelPost = z.infer<typeof ChangePasswordModelPostSchema>

export const SequenceColumnsAtomModelSchema = z.object({
  checked: z.boolean().exactOptional(),
  field: z.string().exactOptional(),
  label: z.string().exactOptional(),
})

export type SequenceColumnsAtomModel = z.infer<typeof SequenceColumnsAtomModelSchema>

export const ColumnsHeadersSchema = z.object({
  columns_headers: z.array(SequenceColumnsAtomModelSchema).exactOptional(),
  inline_headers: z.array(SequenceColumnsAtomModelSchema).exactOptional(),
})

export type ColumnsHeaders = z.infer<typeof ColumnsHeadersSchema>

export const RoutingAtomSchema = z.object({
  and_conditions: z.object({}).exactOptional(),
  target: z.string().exactOptional(),
})

export type RoutingAtom = z.infer<typeof RoutingAtomSchema>

export const ConnectionModelPostSchema = z.object({
  event: z
    .enum([
      'document_predict',
      'document_evaluate',
      'document_text',
      'document_split',
      'document_delete',
    ])
    .meta({ examples: ['document_predict'] }),
  integration: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] }),
  routing: z.array(RoutingAtomSchema).exactOptional(),
  scope: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] })
    .exactOptional(),
  what: z.enum(['original', 'reply_to', 'ready', 'submit']).meta({ examples: ['original'] }),
})

export type ConnectionModelPost = z.infer<typeof ConnectionModelPostSchema>

export const ConnectionModelGetSchema = z.intersection(
  ConnectionModelPostSchema,
  z.object({ id: z.string() }),
)

export type ConnectionModelGet = z.infer<typeof ConnectionModelGetSchema>

export const CustomAtomSchema = z.object({})

export type CustomAtom = z.infer<typeof CustomAtomSchema>

export const ExcelAtomSchema = z.object({
  add_automation_blockers: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  add_confidence: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  add_text: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  enable_key_value: z.boolean().meta({ examples: [false] }),
  multiple_value_separator: z
    .string()
    .length(1)
    .meta({ examples: [';'] })
    .exactOptional(),
})

export type ExcelAtom = z.infer<typeof ExcelAtomSchema>

export const FilterAtomSchema = z.object({
  end_date: z.iso.datetime({ offset: true }).exactOptional(),
  list: z.array(z.string()).exactOptional(),
  start_date: z.iso.datetime({ offset: true }).exactOptional(),
  type: z.enum(['project', 'inbox', 'document']).meta({ examples: ['project'] }),
})

export type FilterAtom = z.infer<typeof FilterAtomSchema>

export const CustomOutputPostSchema = z.object({
  custom: CustomAtomSchema.exactOptional(),
  excel: ExcelAtomSchema.exactOptional(),
  filter: FilterAtomSchema.exactOptional(),
})

export type CustomOutputPost = z.infer<typeof CustomOutputPostSchema>

export const DashboardSettingsModelGetSchema = z.object({
  autolearning: z.boolean().exactOptional(),
  dashboard_timeout: z.int().exactOptional(),
  default_date_range: z.object({}).exactOptional(),
  default_inbox_size: z.object({}).exactOptional(),
  default_inbox_sorting: z.object({}).exactOptional(),
  flexible_filters: z.array(z.object({})).exactOptional(),
  navigation_menu: z.object({}).exactOptional(),
  process_unreadable: z.boolean().exactOptional(),
  sequence_columns_of_inbox: ColumnsHeadersSchema.exactOptional(),
  show_digital_annotations: z.boolean().exactOptional(),
  show_filters: z.object({}).exactOptional(),
  show_inbox_actions: z.object({}).exactOptional(),
  studio_format_options: z.object({}).exactOptional(),
  upload_options: z.object({}).exactOptional(),
  welcome_counters: z.boolean().exactOptional(),
  welcome_counters_options: z.object({}).exactOptional(),
})

export type DashboardSettingsModelGet = z.infer<typeof DashboardSettingsModelGetSchema>

export const DashboardSettingsModelPatchSchema = z.object({
  scope: z.string().exactOptional(),
  settings: DashboardSettingsModelGetSchema.exactOptional(),
})

export type DashboardSettingsModelPatch = z.infer<typeof DashboardSettingsModelPatchSchema>

export const DataRetentionAtomModelSchema = z.object({
  age: z
    .int()
    .default(-1)
    .meta({ examples: [30] })
    .exactOptional(),
  how: z
    .enum(['FULL', 'SOURCE_FILES'])
    .default('FULL')
    .meta({ examples: ['FULL'] })
    .exactOptional(),
  what: z
    .enum(['ALL', 'DONE'])
    .default('ALL')
    .meta({ examples: ['ALL'] })
    .exactOptional(),
})

export type DataRetentionAtomModel = z.infer<typeof DataRetentionAtomModelSchema>

export const ScopeModelSchema = z.object({
  id: z.string().exactOptional(),
  level: z.string().exactOptional(),
})

export type ScopeModel = z.infer<typeof ScopeModelSchema>

export const DataRetentionModelSchema = z.object({
  scope: ScopeModelSchema.exactOptional(),
  settings: z.array(DataRetentionAtomModelSchema).exactOptional(),
})

export type DataRetentionModel = z.infer<typeof DataRetentionModelSchema>

export const DataRetentionModelPatchSchema = z.object({
  settings: z.array(DataRetentionAtomModelSchema).exactOptional(),
})

export type DataRetentionModelPatch = z.infer<typeof DataRetentionModelPatchSchema>

export const DocumentIdsSchema = z.object({
  document_ids: z
    .array(z.string().meta({ examples: ['abcdef123456789abcdef123'] }))
    .exactOptional(),
})

export type DocumentIds = z.infer<typeof DocumentIdsSchema>

export const StateModelGetSchema = z.object({
  by: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] })
    .exactOptional(),
  since: z.iso.datetime({ offset: true }).exactOptional(),
  value: z.boolean().exactOptional(),
})

export type StateModelGet = z.infer<typeof StateModelGetSchema>

export const FileModelGetSchema = z.object({
  embedded_attachment: z.boolean().exactOptional(),
  filehash: z.string().exactOptional(),
  filename: z.string().exactOptional(),
  leaf: z.boolean().exactOptional(),
  page: z.int().exactOptional(),
  page_count: z.int().exactOptional(),
})

export type FileModelGet = z.infer<typeof FileModelGetSchema>

export const StatusDataModelSchema = z.object({
  archived: z.boolean().exactOptional(),
  data: z.boolean().exactOptional(),
  escalate: z.boolean().exactOptional(),
  feedback: z.boolean().exactOptional(),
  lock: z.boolean().exactOptional(),
  ready_accepted: z.boolean().exactOptional(),
  ready_attempts: z.int().exactOptional(),
  reject: z.boolean().exactOptional(),
  reject_accepted: z.boolean().exactOptional(),
  reject_attempts: z.int().exactOptional(),
  sampling: z.boolean().exactOptional(),
  submit_accepted: z.boolean().exactOptional(),
  submit_attempts: z.int().exactOptional(),
  success: z.boolean().exactOptional(),
})

export type StatusDataModel = z.infer<typeof StatusDataModelSchema>

export const TimingsModelGetSchema = z.object({
  done_time: z.iso.datetime({ offset: true }).exactOptional(),
  feedback_time: z.iso.datetime({ offset: true }).exactOptional(),
  processing_period: z.number().exactOptional(),
  receive_time: z.iso.datetime({ offset: true }).exactOptional(),
  start_time: z.iso.datetime({ offset: true }).exactOptional(),
  submit_time: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TimingsModelGet = z.infer<typeof TimingsModelGetSchema>

export const DocumentModelGetSchema = z.object({
  escalate: StateModelGetSchema.exactOptional(),
  feedback: z.object({}).exactOptional(),
  files: z.array(FileModelGetSchema).exactOptional(),
  flag_for_review: z.boolean().exactOptional(),
  id: z.string(),
  inbox: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] }),
  last_version: z.string().exactOptional(),
  lock: StateModelGetSchema.exactOptional(),
  meta_information: z.object({}).exactOptional(),
  opened_by: z.array(StateModelGetSchema).exactOptional(),
  original_filename: z.string(),
  page_count: z.int(),
  prediction: z.object({}).exactOptional(),
  reject: StateModelGetSchema.exactOptional(),
  status_data: StatusDataModelSchema.exactOptional(),
  submitted: StateModelGetSchema.exactOptional(),
  timings: TimingsModelGetSchema.exactOptional(),
  usage_data: z.object({}).exactOptional(),
  versions: z.array(z.object({})).exactOptional(),
})

export type DocumentModelGet = z.infer<typeof DocumentModelGetSchema>

export const DocumentModelPaginatedSchema = z.object({
  page: z.int().meta({ description: 'Current page number' }).exactOptional(),
  per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
  results: z.array(DocumentModelGetSchema).exactOptional(),
  total: z.int().meta({ description: 'Total number of results' }).exactOptional(),
})

export type DocumentModelPaginated = z.infer<typeof DocumentModelPaginatedSchema>

export const DocumentTypeModelSchema = z.object({
  display_name: z.string().exactOptional(),
  field_name: z.string(),
})

export type DocumentTypeModel = z.infer<typeof DocumentTypeModelSchema>

export const DocumentTypeModelGetSchema = z.object({
  document_types: z.array(DocumentTypeModelSchema).exactOptional(),
})

export type DocumentTypeModelGet = z.infer<typeof DocumentTypeModelGetSchema>

export const EnrichmentModelPostSchema = z.object({})

export type EnrichmentModelPost = z.infer<typeof EnrichmentModelPostSchema>

export const EvaluationAtomSchema = z.object({
  gold: z.string(),
  text: z.string(),
  textual_coord: z.array(z.int()).length(6),
  visual_coord: z.array(z.int()).length(6).exactOptional(),
})

export type EvaluationAtom = z.infer<typeof EvaluationAtomSchema>

export const EvaluationsOptionsSchema = z.object({
  additional_column: z.string().exactOptional(),
  include: z.boolean().default(false).exactOptional(),
})

export type EvaluationsOptions = z.infer<typeof EvaluationsOptionsSchema>

export const ExtraModelSchema = z.object({
  entity_id: z
    .string()
    .meta({ description: 'your entity id', examples: ['spn:d6b4feb1-a0bb-408a-b813-6e4eba3e5fef'] })
    .exactOptional(),
  specification_url: z
    .string()
    .meta({
      description: 'Federation metadata document',
      examples: [
        'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/federationmetadata/2007-06/federationmetadata.xml',
      ],
    })
    .exactOptional(),
})

export type ExtraModel = z.infer<typeof ExtraModelSchema>

export const SpanDictModelSchema = z.object({
  '*': z.record(z.string(), z.string()).exactOptional(),
})

export type SpanDictModel = z.infer<typeof SpanDictModelSchema>

export const FieldSettingsModelSchema = z.object({
  default_value: z.string().exactOptional(),
  expected_pattern: z.string().exactOptional(),
  nested_field_patterns: SpanDictModelSchema.exactOptional(),
  override_default_patterns: z.boolean().exactOptional(),
})

export type FieldSettingsModel = z.infer<typeof FieldSettingsModelSchema>

export const FieldSettingsDictModelSchema = z.object({
  '*': z.record(z.string(), FieldSettingsModelSchema).exactOptional(),
})

export type FieldSettingsDictModel = z.infer<typeof FieldSettingsDictModelSchema>

export const FieldsInMetadataSchema = z.object({
  annotations: z.array(z.string()).exactOptional(),
  lines: z.array(z.string()).exactOptional(),
  meta_information: z.array(z.string()).exactOptional(),
})

export type FieldsInMetadata = z.infer<typeof FieldsInMetadataSchema>

export const OptionModelSchema = z.object({
  active: z.boolean(),
  display_name: z.string().exactOptional(),
  name: z.string(),
})

export type OptionModel = z.infer<typeof OptionModelSchema>

export const LabelModelSchema = z.object({
  category: z
    .enum(['annotation', 'tag', 'separator', 'computed'])
    .default('annotation')
    .meta({ examples: ['annotation'] })
    .exactOptional(),
  count_in_evaluation: z
    .boolean()
    .default(true)
    .meta({ description: 'A flag that determines whether to count this field for evaluation' })
    .exactOptional(),
  description: z.string().meta({ description: 'A description of this field' }).exactOptional(),
  display_name: z.string().exactOptional(),
  field_name: z.string(),
  formula: z
    .string()
    .meta({ description: 'An excel-like formula for conditional logic' })
    .exactOptional(),
  initialized: z.boolean().default(true).exactOptional(),
  is_library: z.boolean().default(false).exactOptional(),
  mandatory: z.boolean().default(true).exactOptional(),
  mandatory_if: z
    .object({})
    .meta({ description: 'A value to decide if mandatory based on other field' })
    .exactOptional(),
  multiple: z.boolean().default(true).exactOptional(),
  options: z.array(OptionModelSchema).exactOptional(),
  scope: z
    .enum(['document', 'page', 'section'])
    .default('section')
    .meta({ examples: ['section'] })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .default('string')
    .meta({ examples: ['string'] })
    .exactOptional(),
  visible: z.boolean().default(true).exactOptional(),
  visible_if: z
    .object({})
    .meta({ description: 'A value to decide if shown in UI' })
    .exactOptional(),
})

export type LabelModel = z.infer<typeof LabelModelSchema>

export const SectionModelSchema = z.object({ name: z.string(), page: z.int() })

export type SectionModel = z.infer<typeof SectionModelSchema>

export const TableModelSchema = z.object({
  collapsed: z.boolean().exactOptional(),
  columns: z.array(LabelModelSchema).exactOptional(),
  contains_line_items: z.boolean().exactOptional(),
  initialized: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  scope: z
    .enum(['document', 'page', 'section'])
    .default('section')
    .meta({ examples: ['section'] })
    .exactOptional(),
})

export type TableModel = z.infer<typeof TableModelSchema>

export const FormatModelGetSchema = z.object({
  document_types: z.array(DocumentTypeModelSchema).exactOptional(),
  id: z.string(),
  labels: z.array(LabelModelSchema).exactOptional(),
  name: z.string().exactOptional(),
  separators: z.array(SectionModelSchema).default([]).exactOptional(),
  table_types: z.array(TableModelSchema).exactOptional(),
})

export type FormatModelGet = z.infer<typeof FormatModelGetSchema>

export const FormatModelPatchSchema = z.object({
  display_name: z.string().exactOptional(),
  document_types: z.array(DocumentTypeModelSchema).exactOptional(),
  labels: z.array(LabelModelSchema).exactOptional(),
  name: z.string().exactOptional(),
  separators: z.array(SectionModelSchema).default([]).exactOptional(),
  table_types: z.array(TableModelSchema).exactOptional(),
})

export type FormatModelPatch = z.infer<typeof FormatModelPatchSchema>

export const FormatModelPostSchema = z.object({
  display_name: z.string().exactOptional(),
  document_types: z.array(DocumentTypeModelSchema).exactOptional(),
  labels: z.array(LabelModelSchema),
  name: z.string(),
  separators: z.array(SectionModelSchema).default([]).exactOptional(),
  table_types: z.array(TableModelSchema).exactOptional(),
})

export type FormatModelPost = z.infer<typeof FormatModelPostSchema>

export const InboxModelPostSchema = z.object({
  name: z.string(),
  project: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] }),
})

export type InboxModelPost = z.infer<typeof InboxModelPostSchema>

export const InboxModelGetSchema = z.intersection(
  InboxModelPostSchema,
  z.object({ id: z.string() }),
)

export type InboxModelGet = z.infer<typeof InboxModelGetSchema>

export const InboxModelPatchSchema = z.object({
  name: z.string().exactOptional(),
  project: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] })
    .exactOptional(),
})

export type InboxModelPatch = z.infer<typeof InboxModelPatchSchema>

export const IntegrationModelGetSchema = z.object({
  type: z
    .enum(['webhook', 'dropbox', 'office365', 'email', 'imap', 'sftp', 'smtp', 'service_bus'])
    .meta({ examples: ['webhook'] })
    .exactOptional(),
})

export type IntegrationModelGet = z.infer<typeof IntegrationModelGetSchema>

export const KeyValyePairSettingsModelSchema = z.object({
  classification_cutoff: z.int().exactOptional(),
  rule_config: z.object({}).exactOptional(),
  splitting_cutoff: z.int().exactOptional(),
  uer_pre_config: z.object({}).exactOptional(),
})

export type KeyValyePairSettingsModel = z.infer<typeof KeyValyePairSettingsModelSchema>

export const MetadataOptionsSchema = z.object({
  columns: z.array(z.string()).exactOptional(),
  fields: FieldsInMetadataSchema.exactOptional(),
  include: z.boolean().default(false).exactOptional(),
  rename: z.object({}).exactOptional(),
})

export type MetadataOptions = z.infer<typeof MetadataOptionsSchema>

export const PermissionsModelSchema = z.object({
  create_dropbox_user: z.boolean().default(false).exactOptional(),
  create_inbox: z.boolean().default(false).exactOptional(),
  create_webhook: z.boolean().default(false).exactOptional(),
  de_escalate_document: z.boolean().default(false).exactOptional(),
  delete_tenant: z.boolean().default(false).exactOptional(),
  delete_webhook: z.boolean().default(false).exactOptional(),
  edit_backend_settings: z.boolean().default(false).exactOptional(),
  edit_beats: z.boolean().default(false).exactOptional(),
  edit_dashboard_settings: z.boolean().default(false).exactOptional(),
  edit_data_retention_settings: z.boolean().default(false).exactOptional(),
  edit_flow_settings: z.boolean().default(false).exactOptional(),
  edit_format_settings: z.boolean().default(false).exactOptional(),
  edit_integration_settings: z.boolean().default(false).exactOptional(),
  edit_integrations: z.boolean().default(false).exactOptional(),
  edit_predictor_settings: z.boolean().default(false).exactOptional(),
  edit_reports: z.boolean().default(false).exactOptional(),
  edit_retention_settings: z.boolean().default(false).exactOptional(),
  edit_review_settings: z.boolean().default(false).exactOptional(),
  edit_roles: z.boolean().default(false).exactOptional(),
  edit_sampling_settings: z.boolean().default(false).exactOptional(),
  edit_security_settings: z.boolean().default(false).exactOptional(),
  edit_templates: z.boolean().default(false).exactOptional(),
  edit_thresholds_settings: z.boolean().default(false).exactOptional(),
  edit_translations: z.boolean().default(false).exactOptional(),
  edit_users: z.boolean().default(false).exactOptional(),
  escalate_document: z.boolean().default(false).exactOptional(),
  never_twice: z.boolean().default(false).exactOptional(),
  pick_next_escalated: z.boolean().default(false).exactOptional(),
  read_beats: z.boolean().default(false).exactOptional(),
  read_data_retention_settings: z.boolean().default(false).exactOptional(),
  read_feedback: z.boolean().default(false).exactOptional(),
  read_integrations: z.boolean().default(false).exactOptional(),
  read_release_notes: z.boolean().default(false).exactOptional(),
  read_reports: z.boolean().default(false).exactOptional(),
  read_thresholds_settings: z.boolean().default(false).exactOptional(),
  read_webhook: z.boolean().default(false).exactOptional(),
  reject_document: z.boolean().default(false).exactOptional(),
  release_lock: z.boolean().default(false).exactOptional(),
  review: z.boolean().default(false).exactOptional(),
  submit: z.boolean().default(false).exactOptional(),
  update_webhook: z.boolean().default(false).exactOptional(),
  upload: z.boolean().default(false).exactOptional(),
  versions: z.boolean().default(false).exactOptional(),
  view_api_keys: z.boolean().default(false).exactOptional(),
  view_list: z.boolean().default(false).exactOptional(),
  view_projects: z.boolean().default(false).exactOptional(),
  view_statistics: z.boolean().default(false).exactOptional(),
  view_templates: z.boolean().default(false).exactOptional(),
  write_feedback: z.boolean().default(false).exactOptional(),
  write_release_notes: z.boolean().default(false).exactOptional(),
})

export type PermissionsModel = z.infer<typeof PermissionsModelSchema>

export const TableExtractionSettingsModelSchema = z.object({
  field_settings: FieldSettingsDictModelSchema.exactOptional(),
})

export type TableExtractionSettingsModel = z.infer<typeof TableExtractionSettingsModelSchema>

export const PredictorSettingModelSchema = z.object({
  blacklist: z.object({}).exactOptional(),
  expected_values: z.object({}).exactOptional(),
  fallback: z.object({}).exactOptional(),
  key_value_pairs: KeyValyePairSettingsModelSchema.exactOptional(),
  table_extraction_settings: TableExtractionSettingsModelSchema.exactOptional(),
  whitelist: z.object({}).exactOptional(),
})

export type PredictorSettingModel = z.infer<typeof PredictorSettingModelSchema>

export const PredictorModelGetSchema = z.intersection(
  PredictorSettingModelSchema,
  z.object({ scope: z.string() }),
)

export type PredictorModelGet = z.infer<typeof PredictorModelGetSchema>

export const ProjectModelPatchSchema = z.object({
  default_document_type: z
    .string()
    .meta({ description: 'This format is chosen as fallback' })
    .exactOptional(),
  default_format: z
    .string()
    .meta({ description: 'This format is chosen as fallback' })
    .exactOptional(),
  formats: z
    .array(z.string().meta({ description: 'format IDs' }))
    .min(1)
    .exactOptional(),
  name: z.string().exactOptional(),
  split_into_sections: z.boolean().exactOptional(),
  sub_page_splitting: z.boolean().exactOptional(),
  timeout: z
    .int()
    .meta({ examples: [10] })
    .exactOptional(),
})

export type ProjectModelPatch = z.infer<typeof ProjectModelPatchSchema>

export const ProjectModelPostSchema = z.object({
  default_document_type: z
    .string()
    .meta({ description: 'This format is chosen as fallback' })
    .exactOptional(),
  default_format: z
    .string()
    .meta({ description: 'This format is chosen as fallback' })
    .exactOptional(),
  formats: z.array(z.string().meta({ description: 'format IDs' })).min(1),
  name: z.string(),
  split_into_sections: z.boolean().default(true),
  sub_page_splitting: z.boolean().default(false),
  timeout: z
    .int()
    .meta({ examples: [10] })
    .exactOptional(),
})

export type ProjectModelPost = z.infer<typeof ProjectModelPostSchema>

export const SimpleIncludeSchema = z.object({ include: z.boolean().default(false).exactOptional() })

export type SimpleInclude = z.infer<typeof SimpleIncludeSchema>

export const ReportModelPostSchema = z.object({
  annotations: AnnotationOptionsSchema.exactOptional(),
  automation_blockers: SimpleIncludeSchema.exactOptional(),
  automation_score: SimpleIncludeSchema.exactOptional(),
  automation_what_if: SimpleIncludeSchema.exactOptional(),
  cover: SimpleIncludeSchema.exactOptional(),
  documents: z
    .array(
      z
        .string()
        .regex(/[A-z0-9]/)
        .length(24)
        .meta({ examples: ['abcdef123456789abcdef123'] }),
    )
    .exactOptional(),
  elapse_time: SimpleIncludeSchema.exactOptional(),
  evaluations: EvaluationsOptionsSchema.exactOptional(),
  field_automation: SimpleIncludeSchema.exactOptional(),
  inboxes: z
    .array(
      z
        .string()
        .regex(/[A-z0-9]/)
        .length(24)
        .meta({ examples: ['abcdef123456789abcdef123'] }),
    )
    .exactOptional(),
  lines: SimpleIncludeSchema.exactOptional(),
  metadata: MetadataOptionsSchema.exactOptional(),
  name: z.string().exactOptional(),
  page_classification: SimpleIncludeSchema.exactOptional(),
  projects: z
    .array(
      z
        .string()
        .regex(/[A-z0-9]/)
        .length(24)
        .meta({ examples: ['abcdef123456789abcdef123'] }),
    )
    .exactOptional(),
  sections: SimpleIncludeSchema.exactOptional(),
  separator: z.string().default('|').exactOptional(),
  sources: z
    .array(z.enum(['human', 'machine']).meta({ examples: ['human'] }))
    .default(['human', 'machine'])
    .exactOptional(),
  text: SimpleIncludeSchema.exactOptional(),
  version_name: z.string().exactOptional(),
})

export type ReportModelPost = z.infer<typeof ReportModelPostSchema>

export const ReportModelFullGenerateSchema = z.intersection(
  ReportModelPostSchema,
  z.object({
    delivery_method: z
      .enum(['email', 'download'])
      .default('download')
      .meta({ examples: ['email'] })
      .exactOptional(),
    email: z.string().exactOptional(),
    end_date: z.iso.datetime({ offset: true }).exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
  }),
)

export type ReportModelFullGenerate = z.infer<typeof ReportModelFullGenerateSchema>

export const ReportModelGetSchema = z.intersection(
  ReportModelPostSchema,
  z.object({ id: z.string() }),
)

export type ReportModelGet = z.infer<typeof ReportModelGetSchema>

export const ResetPasswordModelPostSchema = z.object({
  new_password: z.string().meta({ description: "the new user's password" }).exactOptional(),
  token: z.string().meta({ description: 'the token to reset the password' }).exactOptional(),
  user_name: z.string().meta({ description: 'the username' }).exactOptional(),
})

export type ResetPasswordModelPost = z.infer<typeof ResetPasswordModelPostSchema>

export const ReviewSettingsModelGetSchema = z.object({
  default_zoom: z.object({}).exactOptional(),
  first_toolbar: z.object({}).exactOptional(),
  lock_expiry: z.object({}).exactOptional(),
  review_options: z.object({}).exactOptional(),
  second_toolbar: z.object({}).exactOptional(),
})

export type ReviewSettingsModelGet = z.infer<typeof ReviewSettingsModelGetSchema>

export const ReviewSettingsModelPatchSchema = z.object({
  scope: z.string().exactOptional(),
  settings: ReviewSettingsModelGetSchema.exactOptional(),
})

export type ReviewSettingsModelPatch = z.infer<typeof ReviewSettingsModelPatchSchema>

export const RoleModelPostSchema = z.object({
  name: z.string(),
  permissions: PermissionsModelSchema,
})

export type RoleModelPost = z.infer<typeof RoleModelPostSchema>

export const RoleModelGetSchema = z.intersection(RoleModelPostSchema, z.object({ id: z.string() }))

export type RoleModelGet = z.infer<typeof RoleModelGetSchema>

export const RoleModelPatchSchema = z.object({
  name: z.string().exactOptional(),
  permissions: PermissionsModelSchema.exactOptional(),
})

export type RoleModelPatch = z.infer<typeof RoleModelPatchSchema>

export const RuleConfigModelSchema = z.object({ rule_config: z.object({}).exactOptional() })

export type RuleConfigModel = z.infer<typeof RuleConfigModelSchema>

export const RuleConfigModelGetSchema = z.intersection(
  RuleConfigModelSchema,
  z.object({ scope: z.string() }),
)

export type RuleConfigModelGet = z.infer<typeof RuleConfigModelGetSchema>

export const SamplingModelPatchSchema = z.object({
  auto_reject_FFR: z.int().exactOptional(),
  auto_submit_FFR: z.int().exactOptional(),
  second_pass_FFR: z.int().exactOptional(),
  second_pass_STP: z.int().exactOptional(),
})

export type SamplingModelPatch = z.infer<typeof SamplingModelPatchSchema>

export const SamplingModelGetSchema = z.intersection(
  SamplingModelPatchSchema,
  z.object({ scope: z.string() }),
)

export type SamplingModelGet = z.infer<typeof SamplingModelGetSchema>

export const SectionAtomSchema = z.object({
  confidence: z.int().exactOptional(),
  document_type: z.string().exactOptional(),
  format: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] })
    .exactOptional(),
  page: z.int(),
})

export type SectionAtom = z.infer<typeof SectionAtomSchema>

export const ThresholdModelSchema = z.object({
  annotations: z.object({}).exactOptional(),
  lines: z.object({}).exactOptional(),
  sections: z.object({}).exactOptional(),
})

export type ThresholdModel = z.infer<typeof ThresholdModelSchema>

export const SettingThresholdModelPatchSchema = z.object({
  thresholds: ThresholdModelSchema.exactOptional(),
})

export type SettingThresholdModelPatch = z.infer<typeof SettingThresholdModelPatchSchema>

export const SettingThresholdModelGetSchema = z.intersection(
  SettingThresholdModelPatchSchema,
  z.object({ scope: z.string().default('').exactOptional() }),
)

export type SettingThresholdModelGet = z.infer<typeof SettingThresholdModelGetSchema>

export const SsoConfigModelSchema = z.object({
  extra: ExtraModelSchema.exactOptional(),
  provider: z
    .string()
    .meta({
      description:
        'usually your company name, only used for visualisation: log in as <provider> employee',
    }),
  type: z
    .literal('saml')
    .default('saml')
    .meta({
      description: 'Type of SSO integration, for now only SAML is supported',
      examples: ['saml'],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'SAML-P sign-on endpoint',
      examples: ['https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2'],
    })
    .exactOptional(),
})

export type SsoConfigModel = z.infer<typeof SsoConfigModelSchema>

export const SsoConfigModelGetSchema = z.object({
  extra: ExtraModelSchema.exactOptional(),
  id: z.string(),
  provider: z
    .string()
    .meta({
      description:
        'usually your company name, only used for visualisation: log in as <provider> employee',
    }),
  type: z
    .literal('saml')
    .default('saml')
    .meta({
      description: 'Type of SSO integration, for now only SAML is supported',
      examples: ['saml'],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'SAML-P sign-on endpoint',
      examples: ['https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2'],
    })
    .exactOptional(),
})

export type SsoConfigModelGet = z.infer<typeof SsoConfigModelGetSchema>

export const SsoModelSchema = z.object({
  token: z
    .string()
    .meta({ description: 'the access token (JWT for oauth or SAML response)' })
    .exactOptional(),
  type: z
    .enum(['oauth', 'saml'])
    .meta({ description: 'the type of SSO token', examples: ['oauth'] })
    .exactOptional(),
})

export type SsoModel = z.infer<typeof SsoModelSchema>

export const StatusDataPostSchema = z.object({
  escalate: StateModelGetSchema.exactOptional(),
  last_version: z.string().exactOptional(),
  lock: StateModelGetSchema.exactOptional(),
  opened_by: StateModelGetSchema.exactOptional(),
  reject: StateModelGetSchema.exactOptional(),
  status_data: StatusDataModelSchema.exactOptional(),
  submitted: StateModelGetSchema.exactOptional(),
  timings: TimingsModelGetSchema.exactOptional(),
})

export type StatusDataPost = z.infer<typeof StatusDataPostSchema>

export const ColumnBoundSchema = z.object({
  field_name: z.string().exactOptional(),
  x_bounds: z.array(z.int()).length(2).exactOptional(),
})

export type ColumnBound = z.infer<typeof ColumnBoundSchema>

export const TableAnnotationPostSchema = z.object({
  bottom_right: z.array(z.int()).length(3).exactOptional(),
  columns: z.array(ColumnBoundSchema).exactOptional(),
  first_row_y_bounds: z.array(z.int()).length(2).exactOptional(),
  header_bottom_y: z.int().exactOptional(),
  name: z.string().exactOptional(),
  top_left: z.array(z.int()).length(3).exactOptional(),
})

export type TableAnnotationPost = z.infer<typeof TableAnnotationPostSchema>

export const TagFieldModelGetSchema = z.object({ tag_fields: z.object({}).exactOptional() })

export type TagFieldModelGet = z.infer<typeof TagFieldModelGetSchema>

export const TenantModelGetSchema = z.object({ id: z.string() })

export type TenantModelGet = z.infer<typeof TenantModelGetSchema>

export const TenantModelPatchSchema = z.object({
  code: z.int().exactOptional(),
  email: z.string().exactOptional(),
})

export type TenantModelPatch = z.infer<typeof TenantModelPatchSchema>

export const TokenModelBaseSchema = z.object({
  roles: z.array(TokenRoleModelSchema).meta({ description: 'the user roles' }).exactOptional(),
  username: z.string().meta({ description: 'the user username' }),
})

export type TokenModelBase = z.infer<typeof TokenModelBaseSchema>

export const TokenReplyModelSchema = z.object({ authentication_token: z.string() })

export type TokenReplyModel = z.infer<typeof TokenReplyModelSchema>

export const UserRoleModelSchema = z.object({
  document_id: z.string().meta({ description: 'limited to a document' }).exactOptional(),
  inbox: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] })
    .exactOptional(),
  role: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] }),
})

export type UserRoleModel = z.infer<typeof UserRoleModelSchema>

export const UserModelGetSchema = z.object({
  active: z.boolean().meta({ description: 'Inactive users have to reset their password first' }),
  confirmed_at: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.string(),
  roles: z.array(UserRoleModelSchema).meta({ description: 'the user roles' }),
  username: z.string().meta({ description: 'the user username' }),
})

export type UserModelGet = z.infer<typeof UserModelGetSchema>

export const UserRoleModelPatchSchema = z.object({
  inbox: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] })
    .exactOptional(),
  role: z
    .string()
    .regex(/[A-z0-9]/)
    .length(24)
    .meta({ examples: ['abcdef123456789abcdef123'] })
    .exactOptional(),
})

export type UserRoleModelPatch = z.infer<typeof UserRoleModelPatchSchema>

export const UserModelPatchSchema = z.object({
  roles: z.array(UserRoleModelPatchSchema).meta({ description: 'the user roles' }).exactOptional(),
  username: z.string().meta({ description: 'the user username' }).exactOptional(),
})

export type UserModelPatch = z.infer<typeof UserModelPatchSchema>

export const UserModelPostSchema = z.object({
  active: z.boolean().meta({ description: 'Inactive users have to reset their password first' }),
  password: z.string().meta({ description: 'the user password' }).exactOptional(),
  roles: z.array(UserRoleModelSchema).meta({ description: 'the user roles' }),
  username: z.string().meta({ description: 'the user username' }),
})

export type UserModelPost = z.infer<typeof UserModelPostSchema>

export const VersionCompareSchema = z.object({
  cmp_version_1: z.string(),
  cmp_version_2: z.string(),
  name: z.string(),
})

export type VersionCompare = z.infer<typeof VersionCompareSchema>

export const AnnotationsSchema = z.object({ string: z.array(EvaluationAtomSchema).exactOptional() })

export type Annotations = z.infer<typeof AnnotationsSchema>

export const CellsSchema = z.object({ string: EvaluationAtomSchema.exactOptional() })

export type Cells = z.infer<typeof CellsSchema>

export const LinesSchema = z.object({ string: z.array(CellsSchema).exactOptional() })

export type Lines = z.infer<typeof LinesSchema>

export const VersionPostSchema = z.object({
  annotations: AnnotationsSchema.exactOptional(),
  cmp_version: z.string().exactOptional(),
  evaluate: z.boolean().default(true).exactOptional(),
  lines: LinesSchema.exactOptional(),
  name: z.string().exactOptional(),
  sections: z.array(SectionAtomSchema).exactOptional(),
})

export type VersionPost = z.infer<typeof VersionPostSchema>

export const WorkflowModelSchema = z.object({
  graph: z.object({}).exactOptional(),
  links: z.object({}).exactOptional(),
  nodes: z.object({}).exactOptional(),
})

export type WorkflowModel = z.infer<typeof WorkflowModelSchema>

export const DictionarySchema = z.object({})

export type Dictionary = z.infer<typeof DictionarySchema>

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
      schema: z.object({ file: z.file().meta({ description: 'File to handle' }) }),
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
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: AuthModelSchema,
  response: TokenReplyModelSchema,
})

export const getAuthApiKeyHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(APIKeyModelSchema),
})

export const postAuthApiKeyHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: APIKeyRequestSchema,
  response: APIKeyModelSchema,
})

export const getAuthApiKeyInboxInboxIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(APIKeyModelSchema),
})

export const postAuthApiKeyInboxInboxIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: APIKeyRequestSchema,
  response: APIKeyModelSchema,
})

export const getAuthApiKeyKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: APIKeyModelSchema,
})

export const deleteAuthApiKeyKeyHandler = defineHandler({ param: z.object({ key: z.string() }) })

export const patchAuthApiKeyKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: APIKeyModelSchema,
})

export const postAuthEphemeralHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: TokenReplyModelSchema,
})

export const postAuthGetJWTHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: TokenModelBaseSchema,
  response: TokenReplyModelSchema,
})

export const postAuthResetPasswordHandler = defineHandler({ json: ResetPasswordModelPostSchema })

export const postAuthTokenHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: TokenModelBaseSchema,
  response: TokenReplyModelSchema,
})

export const getConnectionsHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(ConnectionModelGetSchema),
})

export const postConnectionsHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: ConnectionModelPostSchema,
  response: ConnectionModelGetSchema,
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connection_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: ConnectionModelGetSchema,
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connection_id: z.string() }),
})

export const patchConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connection_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: ConnectionModelPostSchema,
  response: ConnectionModelGetSchema,
})

export const getDataRetentionSettingsHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(DataRetentionModelSchema),
})

export const getDataRetentionSettingsLevelIdHandler = defineHandler({
  param: z.object({ level: z.string(), id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: DataRetentionModelSchema,
})

export const deleteDataRetentionSettingsLevelIdHandler = defineHandler({
  param: z.object({ level: z.string(), id: z.string() }),
})

export const patchDataRetentionSettingsLevelIdHandler = defineHandler({
  param: z.object({ level: z.string(), id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: DataRetentionModelPatchSchema,
  response: DataRetentionModelSchema,
})

export const postDocumentsIndexHandler = defineHandler({
  form: z.object({
    experimental: z
      .stringbool()
      .meta({ description: 'Use the experimental processing workflow' })
      .exactOptional(),
    file: z.file().meta({ description: 'File to process' }),
    inbox_id: z
      .string()
      .meta({ description: 'Inbox to use. Default to the **invoice** inbox' })
      .exactOptional(),
    key_value_flag: z
      .stringbool()
      .default(true)
      .meta({ description: 'If true the result will only contains mapping of prediction = value' })
      .exactOptional(),
  }),
})

export const postDocumentsCustomOutputHandler = defineHandler({ json: CustomOutputPostSchema })

export const postDocumentsEnrichHandler = defineHandler({ json: EnrichmentModelPostSchema })

export const postDocumentsFileQueryDataTypeHandler = defineHandler({
  param: z.object({ data_type: z.string().default('document') }),
  json: DocumentIdsSchema,
})

export const postDocumentsQueryQueryTypeHandler = defineHandler({
  param: z.object({ query_type: z.string() }),
  json: AggregationPipelinePostSchema,
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
})

export const deleteDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  query: z.object({ how: z.enum(['FULL', 'SOURCE_FILES']).exactOptional() }),
})

export const postDocumentsDocumentIdCompareVersionsHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  json: VersionCompareSchema,
})

export const getDocumentsDocumentIdCustomOutputHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
})

export const postDocumentsDocumentIdFeedbackHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  json: VersionPostSchema,
})

export const getDocumentsDocumentIdLastVersionHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  query: z.object({
    name: z.string().exactOptional(),
    source: z.string().exactOptional(),
    is_evaluated: z.stringbool().default(false).exactOptional(),
  }),
})

export const getDocumentsDocumentIdOriginalFileHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
})

export const getDocumentsDocumentIdPagePageRangeHandler = defineHandler({
  param: z.object({ page_range: z.string(), document_id: z.string() }),
})

export const getDocumentsDocumentIdPageThumbnailPageRangeHandler = defineHandler({
  param: z.object({ document_id: z.string(), page_range: z.string() }),
})

export const postDocumentsDocumentIdProcessTableAnnotationHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  json: TableAnnotationPostSchema,
})

export const postDocumentsDocumentIdReprocessHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  query: z.object({
    name: z.string().default('reprocessed').exactOptional(),
    reviewer: z.enum(['Human', 'Machine']).default('Machine').exactOptional(),
  }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: DocumentModelGetSchema,
})

export const getDocumentsDocumentIdReversePageRangeHandler = defineHandler({
  param: z.object({ page_range: z.string(), document_id: z.string() }),
})

export const postDocumentsDocumentIdStatusDataHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: StatusDataPostSchema,
  response: DocumentModelGetSchema,
})

export const getDocumentsDocumentIdTextHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
})

export const getDocumentsDocumentIdWorkflowHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: WorkflowModelSchema,
})

export const postDocumentsInboxIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  form: z.object({
    experimental: z
      .stringbool()
      .meta({ description: 'Use the experimental processing workflow' })
      .exactOptional(),
    file: z.file().meta({ description: 'File to process' }),
    key_value_flag: z
      .stringbool()
      .default(false)
      .meta({ description: 'If true the result will only contains mapping of prediction = value' })
      .exactOptional(),
    sync: z
      .stringbool()
      .default(true)
      .meta({ description: 'Flag enable sync or async processing' })
      .exactOptional(),
  }),
})

export const patchDocumentsInboxIdCopyInboxHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  json: DocumentIdsSchema,
})

export const patchDocumentsInboxIdMoveInboxHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  json: DocumentIdsSchema,
})

export const getFormatsHandler = defineHandler({})

export const postFormatsHandler = defineHandler({ json: FormatModelPostSchema })

export const getFormatsDocumentTypesHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: DocumentTypeModelGetSchema,
})

export const getFormatsFormatIdHandler = defineHandler({
  param: z.object({ format_id: z.string() }),
})

export const deleteFormatsFormatIdHandler = defineHandler({
  param: z.object({ format_id: z.string() }),
})

export const patchFormatsFormatIdHandler = defineHandler({
  param: z.object({ format_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: FormatModelPatchSchema,
  response: FormatModelGetSchema,
})

export const getFormatsScopeTagFieldsHandler = defineHandler({
  param: z.object({ scope: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: TagFieldModelGetSchema,
})

export const getInboxesHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(InboxModelGetSchema),
})

export const postInboxesHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: InboxModelPostSchema,
  response: InboxModelGetSchema,
})

export const getInboxesInboxIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: InboxModelGetSchema,
})

export const deleteInboxesInboxIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
})

export const patchInboxesInboxIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: InboxModelPatchSchema,
  response: InboxModelGetSchema,
})

export const getInboxesInboxIdDocumentVersionsHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
})

export const getInboxesInboxIdDocumentsHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(DocumentModelGetSchema),
})

export const deleteInboxesInboxIdDocumentsHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  query: z.object({
    how: z.enum(['FULL', 'SOURCE_FILES']).default('FULL').exactOptional(),
    what: z.enum(['ALL', 'DONE']).default('ALL').exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
    end_date: z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const getInboxesInboxIdPaginatedHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    start_receive_date: z.iso.datetime({ offset: true }).exactOptional(),
    end_receive_date: z.iso.datetime({ offset: true }).exactOptional(),
    order_by: z.string().exactOptional(),
  }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(DocumentModelPaginatedSchema),
})

export const postInboxesInboxIdReprocessHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  query: z.object({
    name: z.string().default('predicted').exactOptional(),
    reviewer: z.enum(['Human', 'Machine']).default('Machine').exactOptional(),
  }),
  form: z.object({
    hints: z
      .string()
      .meta({
        description:
          'Additional hints as a dictionary. Example: {"VAT_number":{"blacklist":"XXXX.XXX.XXX", "whitelist": ["YYYY.YYY.YYY", "ZZZZ.ZZZ.ZZZ"]}}',
      })
      .exactOptional(),
  }),
})

export const getIntegrationsIndexHandler = defineHandler({})

export const postIntegrationsIndexHandler = defineHandler({ json: IntegrationModelGetSchema })

export const getIntegrationsIntegrationIdHandler = defineHandler({
  param: z.object({ integration_id: z.string() }),
})

export const deleteIntegrationsIntegrationIdHandler = defineHandler({
  param: z.object({ integration_id: z.string() }),
})

export const patchIntegrationsIntegrationIdHandler = defineHandler({
  param: z.object({ integration_id: z.string() }),
  json: IntegrationModelGetSchema,
})

export const getIntegrationsIntegrationIdActivateHandler = defineHandler({
  param: z.object({ integration_id: z.string() }),
  query: z.object({ secret: z.string() }),
})

export const getPredictorSettingsHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(PredictorModelGetSchema),
})

export const getPredictorSettingsScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: PredictorModelGetSchema,
})

export const deletePredictorSettingsScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
})

export const patchPredictorSettingsScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: PredictorSettingModelSchema,
  response: PredictorModelGetSchema,
})

export const getProjectsHandler = defineHandler({})

export const postProjectsHandler = defineHandler({ json: ProjectModelPostSchema })

export const getProjectsProjectIdHandler = defineHandler({
  param: z.object({ project_id: z.string() }),
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: z.object({ project_id: z.string() }),
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: z.object({ project_id: z.string() }),
  json: ProjectModelPatchSchema,
})

export const getReportsHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(ReportModelGetSchema),
})

export const postReportsHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: ReportModelPostSchema,
  response: ReportModelGetSchema,
})

export const postReportsGenerateHandler = defineHandler({ json: ReportModelFullGenerateSchema })

export const getReportsReportIdHandler = defineHandler({
  param: z.object({ report_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: ReportModelGetSchema,
})

export const deleteReportsReportIdHandler = defineHandler({
  param: z.object({ report_id: z.string() }),
})

export const patchReportsReportIdHandler = defineHandler({
  param: z.object({ report_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: ReportModelPostSchema,
  response: ReportModelPostSchema,
})

export const postReportsReportIdGenerateHandler = defineHandler({
  param: z.object({ report_id: z.string() }),
  query: z.object({
    delivery_method: z.enum(['download', 'email']),
    email: z.string().exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
    end_date: z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const getRolesHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(RoleModelGetSchema),
})

export const postRolesHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: RoleModelPostSchema,
  response: RoleModelGetSchema,
})

export const getRolesRoleIdHandler = defineHandler({
  param: z.object({ role_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: RoleModelGetSchema,
})

export const deleteRolesRoleIdHandler = defineHandler({ param: z.object({ role_id: z.string() }) })

export const patchRolesRoleIdHandler = defineHandler({
  param: z.object({ role_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: RoleModelPatchSchema,
  response: RoleModelGetSchema,
})

export const getRuleConfigHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(RuleConfigModelGetSchema),
})

export const postRuleConfigRuleEntityIndexHandler = defineHandler({ json: DictionarySchema })

export const postRuleConfigRuleEntityDocumentIdHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  json: DictionarySchema,
})

export const postRuleConfigWhereToSearchDocumentIdHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  json: DictionarySchema,
})

export const getRuleConfigScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: RuleConfigModelGetSchema,
})

export const deleteRuleConfigScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
})

export const patchRuleConfigScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: RuleConfigModelSchema,
  response: RuleConfigModelGetSchema,
})

export const getSamplingSettingsHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(SamplingModelGetSchema),
})

export const getSamplingSettingsScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: SamplingModelGetSchema,
})

export const deleteSamplingSettingsScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
})

export const patchSamplingSettingsScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: SamplingModelPatchSchema,
  response: SamplingModelGetSchema,
})

export const getSettingsDashboardHandler = defineHandler({
  query: z.object({
    scope: z.string().exactOptional(),
    full: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: DashboardSettingsModelGetSchema,
})

export const patchSettingsDashboardHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: DashboardSettingsModelPatchSchema,
  response: DashboardSettingsModelGetSchema,
})

export const getSettingsReviewHandler = defineHandler({
  query: z.object({
    scope: z.string().exactOptional(),
    full: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: ReviewSettingsModelGetSchema,
})

export const patchSettingsReviewHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: ReviewSettingsModelPatchSchema,
  response: ReviewSettingsModelGetSchema,
})

export const getSsoConfigHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: SsoConfigModelGetSchema,
})

export const postSsoConfigHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: SsoConfigModelSchema,
})

export const deleteSsoConfigSsoConfigIdHandler = defineHandler({
  param: z.object({ sso_config_id: z.string() }),
})

export const postSsoLoginHandler = defineHandler({ json: SsoModelSchema })

export const getStatsUsageHandler = defineHandler({
  query: z.object({
    inbox_id: z.string().exactOptional(),
    start_date: z.string().default('2023-01-31T13:36:39'),
    end_date: z.string().default('2023-03-02T13:36:39'),
    excel_output: z.stringbool().default(false).exactOptional(),
  }),
})

export const getStatsInboxIdHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  query: z.object({
    field_name: z.string().exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
    end_date: z.iso.datetime({ offset: true }).exactOptional(),
    version_name: z
      .string()
      .regex(/^[A-z0-9_-]+$/)
      .exactOptional(),
  }),
})

export const getStatsInboxIdAutomationBlockersHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  query: z.object({
    start_date: z.iso
      .datetime({ offset: true })
      .default('2023-02-02T13:36:39.252495')
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .default('2023-03-02T13:36:39.252527')
      .exactOptional(),
    version_name: z
      .string()
      .regex(/^[A-z0-9_-]+$/)
      .default('predicted')
      .exactOptional(),
    include_detail: z.stringbool().default(false).exactOptional(),
  }),
})

export const postStatsInboxIdBlueDotsHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  form: z.object({
    end_date: z.iso
      .datetime({ offset: true })
      .default('2023-03-02T13:36:39.250962')
      .exactOptional(),
    fields_to_exclude: z
      .string()
      .default('')
      .meta({ description: 'gross_amount,due_date' })
      .exactOptional(),
    level: z
      .string()
      .default('file')
      .meta({ description: 'possible values: file, field' })
      .exactOptional(),
    option_level_fields: z
      .string()
      .default('')
      .meta({ description: 'invoice,receipt' })
      .exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .default('2023-02-02T13:36:39.250933')
      .exactOptional(),
    version_name: z
      .string()
      .regex(/^[A-z0-9_-]+$/)
      .default('submitted')
      .meta({ description: 'provide the version name to evaluate' })
      .exactOptional(),
  }),
})

export const getStatsInboxIdEvaluatedVersionsHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  query: z.object({
    start_date: z.iso
      .datetime({ offset: true })
      .default('2023-02-02T13:36:39.251355')
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .default('2023-03-02T13:36:39.251385')
      .exactOptional(),
    filter_versions: z.stringbool().default(false).exactOptional(),
    last_one_only: z.stringbool().default(true).exactOptional(),
    version_name: z
      .string()
      .regex(/^[A-z0-9_-]+$/)
      .exactOptional(),
  }),
})

export const getStatsInboxIdProcessingHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  query: z.object({
    start_date: z.iso
      .datetime({ offset: true })
      .default('2023-02-02T13:36:39.251761')
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .default('2023-03-02T13:36:39.251794')
      .exactOptional(),
    group_by: z.string().default('pages').exactOptional(),
  }),
})

export const getStatsInboxIdVolumeHandler = defineHandler({
  param: z.object({ inbox_id: z.string() }),
  query: z.object({
    start_date: z.iso
      .datetime({ offset: true })
      .default('2023-02-02T13:36:39.252098')
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .default('2023-03-02T13:36:39.252127')
      .exactOptional(),
    status: z.string().default('to_review').exactOptional(),
    user: z.string().exactOptional(),
  }),
})

export const getStatsScopeAccuracyHandler = defineHandler({
  param: z.object({ scope: z.string() }),
  query: z.object({
    start_date: z.iso
      .datetime({ offset: true })
      .default('2023-02-02T13:36:39.250494')
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .default('2023-03-02T13:36:39.250527')
      .exactOptional(),
    stp_files_only: z.stringbool().default(false).exactOptional(),
    stp_fields_only: z.stringbool().default(false).exactOptional(),
    version_name: z
      .string()
      .regex(/^[A-z0-9_-]+$/)
      .exactOptional(),
    filter_by: z
      .string()
      .regex(/^[A-z0-9_-]+$/)
      .exactOptional(),
  }),
})

export const getStatsScopeStpHandler = defineHandler({
  param: z.object({ scope: z.string() }),
  query: z.object({
    start_date: z.iso
      .datetime({ offset: true })
      .default('2023-02-02T13:36:39.250021')
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .default('2023-03-02T13:36:39.250091')
      .exactOptional(),
    version_name: z
      .string()
      .regex(/^[A-z0-9_-]+$/)
      .default('predicted')
      .exactOptional(),
    filter_by: z
      .string()
      .regex(/^[A-z0-9_-]+$/)
      .exactOptional(),
  }),
})

export const getStyleCustomCssHandler = defineHandler({})

export const postStyleCustomCssHandler = defineHandler({
  form: z.object({ file: z.file().meta({ description: 'File to handle' }) }),
})

export const getStyleLogoPngHandler = defineHandler({})

export const postStyleLogoPngHandler = defineHandler({
  form: z.object({ file: z.file().meta({ description: 'File to handle' }) }),
})

export const deleteTenantHandler = defineHandler({})

export const patchTenantActivateHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: TenantModelPatchSchema,
  response: TenantModelGetSchema,
})

export const getThresholdSettingsHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(SettingThresholdModelGetSchema),
})

export const getThresholdSettingsScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
  query: z.object({ default: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: SettingThresholdModelGetSchema,
})

export const deleteThresholdSettingsScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
})

export const patchThresholdSettingsScopeHandler = defineHandler({
  param: z.object({ scope: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: SettingThresholdModelPatchSchema,
  response: SettingThresholdModelGetSchema,
})

export const getUsersHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: z.array(UserModelGetSchema),
})

export const postUsersHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: UserModelPostSchema,
  response: UserModelGetSchema,
})

export const getUsersMeHandler = defineHandler({
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: UserModelGetSchema,
})

export const postUsersMeChangePasswordHandler = defineHandler({
  json: ChangePasswordModelPostSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  response: UserModelGetSchema,
})

export const deleteUsersUserIdHandler = defineHandler({ param: z.object({ user_id: z.string() }) })

export const patchUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  header: z.object({ 'x-fields': z.string().exactOptional() }),
  json: UserModelPatchSchema,
  response: UserModelGetSchema,
})
