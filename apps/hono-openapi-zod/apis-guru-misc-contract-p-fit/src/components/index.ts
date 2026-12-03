import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const TokenRoleModelSchema = z
  .object({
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
  .meta({ ref: 'TokenRoleModel' })

export type TokenRoleModel = z.infer<typeof TokenRoleModelSchema>

export const APIKeyModelSchema = z
  .object({
    active: z.boolean().meta({ description: 'Is the API Key active or not' }),
    expire_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date at which the API Key will expire' })
      .exactOptional(),
    roles: z.array(TokenRoleModelSchema).meta({ description: 'the user roles' }).exactOptional(),
    token: z.string().meta({ description: 'Token value' }),
    user: z.string().meta({ description: 'Bearer user' }),
  })
  .meta({ ref: 'APIKeyModel' })

export type APIKeyModel = z.infer<typeof APIKeyModelSchema>

export const APIKeyRequestSchema = z
  .strictObject({
    active: z.boolean().meta({ description: 'Is the API Key active or not' }).exactOptional(),
    expire_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date' })
      .exactOptional(),
    roles: z
      .array(TokenRoleModelSchema)
      .meta({ description: 'Roles to grant to this token bearer' }),
    user: z.string().meta({ description: 'User to give to the bearer' }),
  })
  .meta({ ref: 'APIKeyRequest' })

export type APIKeyRequest = z.infer<typeof APIKeyRequestSchema>

export const FilterOIdModelDocSchema = z
  .object({
    $oid: z
      .string()
      .regex(/[A-z0-9]/)
      .length(24)
      .meta({ description: 'Document ID', examples: ['abcdef123456789abcdef123'] })
      .exactOptional(),
  })
  .meta({ ref: 'Filter_OId_Model_Doc' })

export type FilterOIdModelDoc = z.infer<typeof FilterOIdModelDocSchema>

export const FilterOIdModelSchema = z
  .object({
    $oid: z
      .string()
      .regex(/[A-z0-9]/)
      .length(24)
      .meta({ description: 'Inbox ID', examples: ['abcdef123456789abcdef123'] })
      .exactOptional(),
  })
  .meta({ ref: 'Filter_OId_Model' })

export type FilterOIdModel = z.infer<typeof FilterOIdModelSchema>

export const FilterOIdListModelSchema = z
  .object({ $in: z.array(FilterOIdModelSchema).exactOptional() })
  .meta({ ref: 'Filter_OId_List_Model' })

export type FilterOIdListModel = z.infer<typeof FilterOIdListModelSchema>

export const FilterTimingsFieldModelSchema = z
  .object({ timeFrom: z.string().exactOptional(), timeTo: z.string().exactOptional() })
  .meta({ ref: 'Filter_Timings_Field_Model' })

export type FilterTimingsFieldModel = z.infer<typeof FilterTimingsFieldModelSchema>

export const FilterTimeModelSchema = z
  .object({
    $gt: z.iso.datetime({ offset: true }).exactOptional(),
    $gte: z.iso.datetime({ offset: true }).exactOptional(),
    $lt: z.iso.datetime({ offset: true }).exactOptional(),
    $lte: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'Filter_Time_Model' })

export type FilterTimeModel = z.infer<typeof FilterTimeModelSchema>

export const FilterTimingsModelSchema = z
  .object({
    done_time: FilterTimeModelSchema.exactOptional(),
    feedback_time: FilterTimeModelSchema.exactOptional(),
    receive_time: FilterTimeModelSchema.exactOptional(),
    review_start_time: FilterTimeModelSchema.exactOptional(),
    start_time: FilterTimeModelSchema.exactOptional(),
  })
  .meta({ ref: 'Filter_Timings_Model' })

export type FilterTimingsModel = z.infer<typeof FilterTimingsModelSchema>

export const FilterModelSchema = z
  .object({
    _id: FilterOIdModelDocSchema.exactOptional(),
    inbox: FilterOIdListModelSchema.exactOptional(),
    timing_fields: FilterTimingsFieldModelSchema.exactOptional(),
    timings: FilterTimingsModelSchema.exactOptional(),
  })
  .meta({ ref: 'FilterModel' })

export type FilterModel = z.infer<typeof FilterModelSchema>

export const AggregationPipelinePostSchema = z
  .object({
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
  .meta({ ref: 'AggregationPipelinePost' })

export type AggregationPipelinePost = z.infer<typeof AggregationPipelinePostSchema>

export const AnnotationOptionsSchema = z
  .object({
    add_text: z.boolean().default(false).exactOptional(),
    include: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'AnnotationOptions' })

export type AnnotationOptions = z.infer<typeof AnnotationOptionsSchema>

export const AuthModelSchema = z
  .object({
    password: z.string().meta({ description: 'the user password' }),
    username: z.string().meta({ description: 'the user username' }),
  })
  .meta({ ref: 'AuthModel' })

export type AuthModel = z.infer<typeof AuthModelSchema>

export const ChangePasswordModelPostSchema = z
  .object({
    new_password: z.string().meta({ description: "the new user's password" }).exactOptional(),
    old_password: z.string().meta({ description: "the old user's password" }).exactOptional(),
  })
  .meta({ ref: 'ChangePasswordModelPost' })

export type ChangePasswordModelPost = z.infer<typeof ChangePasswordModelPostSchema>

export const SequenceColumnsAtomModelSchema = z
  .object({
    checked: z.boolean().exactOptional(),
    field: z.string().exactOptional(),
    label: z.string().exactOptional(),
  })
  .meta({ ref: 'SequenceColumnsAtomModel' })

export type SequenceColumnsAtomModel = z.infer<typeof SequenceColumnsAtomModelSchema>

export const ColumnsHeadersSchema = z
  .object({
    columns_headers: z.array(SequenceColumnsAtomModelSchema).exactOptional(),
    inline_headers: z.array(SequenceColumnsAtomModelSchema).exactOptional(),
  })
  .meta({ ref: 'ColumnsHeaders' })

export type ColumnsHeaders = z.infer<typeof ColumnsHeadersSchema>

export const RoutingAtomSchema = z
  .object({ and_conditions: z.object({}).exactOptional(), target: z.string().exactOptional() })
  .meta({ ref: 'RoutingAtom' })

export type RoutingAtom = z.infer<typeof RoutingAtomSchema>

export const ConnectionModelPostSchema = z
  .object({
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
  .meta({ ref: 'ConnectionModelPost' })

export type ConnectionModelPost = z.infer<typeof ConnectionModelPostSchema>

export const ConnectionModelGetSchema = z
  .intersection(ConnectionModelPostSchema, z.object({ id: z.string() }))
  .meta({ ref: 'ConnectionModelGet' })

export type ConnectionModelGet = z.infer<typeof ConnectionModelGetSchema>

export const CustomAtomSchema = z.object({}).meta({ ref: 'CustomAtom' })

export type CustomAtom = z.infer<typeof CustomAtomSchema>

export const ExcelAtomSchema = z
  .object({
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
  .meta({ ref: 'ExcelAtom' })

export type ExcelAtom = z.infer<typeof ExcelAtomSchema>

export const FilterAtomSchema = z
  .object({
    end_date: z.iso.datetime({ offset: true }).exactOptional(),
    list: z.array(z.string()).exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
    type: z.enum(['project', 'inbox', 'document']).meta({ examples: ['project'] }),
  })
  .meta({ ref: 'FilterAtom' })

export type FilterAtom = z.infer<typeof FilterAtomSchema>

export const CustomOutputPostSchema = z
  .object({
    custom: CustomAtomSchema.exactOptional(),
    excel: ExcelAtomSchema.exactOptional(),
    filter: FilterAtomSchema.exactOptional(),
  })
  .meta({ ref: 'CustomOutputPost' })

export type CustomOutputPost = z.infer<typeof CustomOutputPostSchema>

export const DashboardSettingsModelGetSchema = z
  .object({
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
  .meta({ ref: 'DashboardSettingsModelGet' })

export type DashboardSettingsModelGet = z.infer<typeof DashboardSettingsModelGetSchema>

export const DashboardSettingsModelPatchSchema = z
  .object({
    scope: z.string().exactOptional(),
    settings: DashboardSettingsModelGetSchema.exactOptional(),
  })
  .meta({ ref: 'DashboardSettingsModelPatch' })

export type DashboardSettingsModelPatch = z.infer<typeof DashboardSettingsModelPatchSchema>

export const DataRetentionAtomModelSchema = z
  .object({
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
  .meta({ ref: 'DataRetentionAtomModel' })

export type DataRetentionAtomModel = z.infer<typeof DataRetentionAtomModelSchema>

export const ScopeModelSchema = z
  .object({ id: z.string().exactOptional(), level: z.string().exactOptional() })
  .meta({ ref: 'ScopeModel' })

export type ScopeModel = z.infer<typeof ScopeModelSchema>

export const DataRetentionModelSchema = z
  .object({
    scope: ScopeModelSchema.exactOptional(),
    settings: z.array(DataRetentionAtomModelSchema).exactOptional(),
  })
  .meta({ ref: 'DataRetentionModel' })

export type DataRetentionModel = z.infer<typeof DataRetentionModelSchema>

export const DataRetentionModelPatchSchema = z
  .object({ settings: z.array(DataRetentionAtomModelSchema).exactOptional() })
  .meta({ ref: 'DataRetentionModelPatch' })

export type DataRetentionModelPatch = z.infer<typeof DataRetentionModelPatchSchema>

export const DocumentIdsSchema = z
  .object({
    document_ids: z
      .array(z.string().meta({ examples: ['abcdef123456789abcdef123'] }))
      .exactOptional(),
  })
  .meta({ ref: 'DocumentIds' })

export type DocumentIds = z.infer<typeof DocumentIdsSchema>

export const StateModelGetSchema = z
  .object({
    by: z
      .string()
      .regex(/[A-z0-9]/)
      .length(24)
      .meta({ examples: ['abcdef123456789abcdef123'] })
      .exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    value: z.boolean().exactOptional(),
  })
  .meta({ ref: 'StateModelGet' })

export type StateModelGet = z.infer<typeof StateModelGetSchema>

export const FileModelGetSchema = z
  .object({
    embedded_attachment: z.boolean().exactOptional(),
    filehash: z.string().exactOptional(),
    filename: z.string().exactOptional(),
    leaf: z.boolean().exactOptional(),
    page: z.int().exactOptional(),
    page_count: z.int().exactOptional(),
  })
  .meta({ ref: 'FileModelGet' })

export type FileModelGet = z.infer<typeof FileModelGetSchema>

export const StatusDataModelSchema = z
  .object({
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
  .meta({ ref: 'StatusDataModel' })

export type StatusDataModel = z.infer<typeof StatusDataModelSchema>

export const TimingsModelGetSchema = z
  .object({
    done_time: z.iso.datetime({ offset: true }).exactOptional(),
    feedback_time: z.iso.datetime({ offset: true }).exactOptional(),
    processing_period: z.number().exactOptional(),
    receive_time: z.iso.datetime({ offset: true }).exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    submit_time: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'TimingsModelGet' })

export type TimingsModelGet = z.infer<typeof TimingsModelGetSchema>

export const DocumentModelGetSchema = z
  .object({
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
  .meta({ ref: 'DocumentModelGet' })

export type DocumentModelGet = z.infer<typeof DocumentModelGetSchema>

export const DocumentModelPaginatedSchema = z
  .object({
    page: z.int().meta({ description: 'Current page number' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    results: z.array(DocumentModelGetSchema).exactOptional(),
    total: z.int().meta({ description: 'Total number of results' }).exactOptional(),
  })
  .meta({ ref: 'DocumentModelPaginated' })

export type DocumentModelPaginated = z.infer<typeof DocumentModelPaginatedSchema>

export const DocumentTypeModelSchema = z
  .object({ display_name: z.string().exactOptional(), field_name: z.string() })
  .meta({ ref: 'DocumentTypeModel' })

export type DocumentTypeModel = z.infer<typeof DocumentTypeModelSchema>

export const DocumentTypeModelGetSchema = z
  .object({ document_types: z.array(DocumentTypeModelSchema).exactOptional() })
  .meta({ ref: 'DocumentTypeModelGet' })

export type DocumentTypeModelGet = z.infer<typeof DocumentTypeModelGetSchema>

export const EnrichmentModelPostSchema = z.object({}).meta({ ref: 'EnrichmentModelPost' })

export type EnrichmentModelPost = z.infer<typeof EnrichmentModelPostSchema>

export const EvaluationAtomSchema = z
  .object({
    gold: z.string(),
    text: z.string(),
    textual_coord: z.array(z.int()).length(6),
    visual_coord: z.array(z.int()).length(6).exactOptional(),
  })
  .meta({ ref: 'EvaluationAtom' })

export type EvaluationAtom = z.infer<typeof EvaluationAtomSchema>

export const EvaluationsOptionsSchema = z
  .object({
    additional_column: z.string().exactOptional(),
    include: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'EvaluationsOptions' })

export type EvaluationsOptions = z.infer<typeof EvaluationsOptionsSchema>

export const ExtraModelSchema = z
  .object({
    entity_id: z
      .string()
      .meta({
        description: 'your entity id',
        examples: ['spn:d6b4feb1-a0bb-408a-b813-6e4eba3e5fef'],
      })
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
  .meta({ ref: 'ExtraModel' })

export type ExtraModel = z.infer<typeof ExtraModelSchema>

export const SpanDictModelSchema = z
  .object({ '*': z.record(z.string(), z.string()).exactOptional() })
  .meta({ ref: 'SpanDictModel' })

export type SpanDictModel = z.infer<typeof SpanDictModelSchema>

export const FieldSettingsModelSchema = z
  .object({
    default_value: z.string().exactOptional(),
    expected_pattern: z.string().exactOptional(),
    nested_field_patterns: SpanDictModelSchema.exactOptional(),
    override_default_patterns: z.boolean().exactOptional(),
  })
  .meta({ ref: 'FieldSettingsModel' })

export type FieldSettingsModel = z.infer<typeof FieldSettingsModelSchema>

export const FieldSettingsDictModelSchema = z
  .object({ '*': z.record(z.string(), FieldSettingsModelSchema).exactOptional() })
  .meta({ ref: 'FieldSettingsDictModel' })

export type FieldSettingsDictModel = z.infer<typeof FieldSettingsDictModelSchema>

export const FieldsInMetadataSchema = z
  .object({
    annotations: z.array(z.string()).exactOptional(),
    lines: z.array(z.string()).exactOptional(),
    meta_information: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'FieldsInMetadata' })

export type FieldsInMetadata = z.infer<typeof FieldsInMetadataSchema>

export const OptionModelSchema = z
  .object({ active: z.boolean(), display_name: z.string().exactOptional(), name: z.string() })
  .meta({ ref: 'OptionModel' })

export type OptionModel = z.infer<typeof OptionModelSchema>

export const LabelModelSchema = z
  .object({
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
  .meta({ ref: 'LabelModel' })

export type LabelModel = z.infer<typeof LabelModelSchema>

export const SectionModelSchema = z
  .object({ name: z.string(), page: z.int() })
  .meta({ ref: 'SectionModel' })

export type SectionModel = z.infer<typeof SectionModelSchema>

export const TableModelSchema = z
  .object({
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
  .meta({ ref: 'TableModel' })

export type TableModel = z.infer<typeof TableModelSchema>

export const FormatModelGetSchema = z
  .object({
    document_types: z.array(DocumentTypeModelSchema).exactOptional(),
    id: z.string(),
    labels: z.array(LabelModelSchema).exactOptional(),
    name: z.string().exactOptional(),
    separators: z.array(SectionModelSchema).default([]).exactOptional(),
    table_types: z.array(TableModelSchema).exactOptional(),
  })
  .meta({ ref: 'FormatModelGet' })

export type FormatModelGet = z.infer<typeof FormatModelGetSchema>

export const FormatModelPatchSchema = z
  .object({
    display_name: z.string().exactOptional(),
    document_types: z.array(DocumentTypeModelSchema).exactOptional(),
    labels: z.array(LabelModelSchema).exactOptional(),
    name: z.string().exactOptional(),
    separators: z.array(SectionModelSchema).default([]).exactOptional(),
    table_types: z.array(TableModelSchema).exactOptional(),
  })
  .meta({ ref: 'FormatModelPatch' })

export type FormatModelPatch = z.infer<typeof FormatModelPatchSchema>

export const FormatModelPostSchema = z
  .object({
    display_name: z.string().exactOptional(),
    document_types: z.array(DocumentTypeModelSchema).exactOptional(),
    labels: z.array(LabelModelSchema),
    name: z.string(),
    separators: z.array(SectionModelSchema).default([]).exactOptional(),
    table_types: z.array(TableModelSchema).exactOptional(),
  })
  .meta({ ref: 'FormatModelPost' })

export type FormatModelPost = z.infer<typeof FormatModelPostSchema>

export const InboxModelPostSchema = z
  .object({
    name: z.string(),
    project: z
      .string()
      .regex(/[A-z0-9]/)
      .length(24)
      .meta({ examples: ['abcdef123456789abcdef123'] }),
  })
  .meta({ ref: 'InboxModelPost' })

export type InboxModelPost = z.infer<typeof InboxModelPostSchema>

export const InboxModelGetSchema = z
  .intersection(InboxModelPostSchema, z.object({ id: z.string() }))
  .meta({ ref: 'InboxModelGet' })

export type InboxModelGet = z.infer<typeof InboxModelGetSchema>

export const InboxModelPatchSchema = z
  .object({
    name: z.string().exactOptional(),
    project: z
      .string()
      .regex(/[A-z0-9]/)
      .length(24)
      .meta({ examples: ['abcdef123456789abcdef123'] })
      .exactOptional(),
  })
  .meta({ ref: 'InboxModelPatch' })

export type InboxModelPatch = z.infer<typeof InboxModelPatchSchema>

export const IntegrationModelGetSchema = z
  .object({
    type: z
      .enum(['webhook', 'dropbox', 'office365', 'email', 'imap', 'sftp', 'smtp', 'service_bus'])
      .meta({ examples: ['webhook'] })
      .exactOptional(),
  })
  .meta({ ref: 'IntegrationModelGet' })

export type IntegrationModelGet = z.infer<typeof IntegrationModelGetSchema>

export const KeyValyePairSettingsModelSchema = z
  .object({
    classification_cutoff: z.int().exactOptional(),
    rule_config: z.object({}).exactOptional(),
    splitting_cutoff: z.int().exactOptional(),
    uer_pre_config: z.object({}).exactOptional(),
  })
  .meta({ ref: 'KeyValyePairSettingsModel' })

export type KeyValyePairSettingsModel = z.infer<typeof KeyValyePairSettingsModelSchema>

export const MetadataOptionsSchema = z
  .object({
    columns: z.array(z.string()).exactOptional(),
    fields: FieldsInMetadataSchema.exactOptional(),
    include: z.boolean().default(false).exactOptional(),
    rename: z.object({}).exactOptional(),
  })
  .meta({ ref: 'MetadataOptions' })

export type MetadataOptions = z.infer<typeof MetadataOptionsSchema>

export const PermissionsModelSchema = z
  .object({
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
  .meta({ ref: 'PermissionsModel' })

export type PermissionsModel = z.infer<typeof PermissionsModelSchema>

export const TableExtractionSettingsModelSchema = z
  .object({ field_settings: FieldSettingsDictModelSchema.exactOptional() })
  .meta({ ref: 'TableExtractionSettingsModel' })

export type TableExtractionSettingsModel = z.infer<typeof TableExtractionSettingsModelSchema>

export const PredictorSettingModelSchema = z
  .object({
    blacklist: z.object({}).exactOptional(),
    expected_values: z.object({}).exactOptional(),
    fallback: z.object({}).exactOptional(),
    key_value_pairs: KeyValyePairSettingsModelSchema.exactOptional(),
    table_extraction_settings: TableExtractionSettingsModelSchema.exactOptional(),
    whitelist: z.object({}).exactOptional(),
  })
  .meta({ ref: 'PredictorSettingModel' })

export type PredictorSettingModel = z.infer<typeof PredictorSettingModelSchema>

export const PredictorModelGetSchema = z
  .intersection(PredictorSettingModelSchema, z.object({ scope: z.string() }))
  .meta({ ref: 'PredictorModelGet' })

export type PredictorModelGet = z.infer<typeof PredictorModelGetSchema>

export const ProjectModelPatchSchema = z
  .object({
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
  .meta({ ref: 'ProjectModelPatch' })

export type ProjectModelPatch = z.infer<typeof ProjectModelPatchSchema>

export const ProjectModelPostSchema = z
  .object({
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
  .meta({ ref: 'ProjectModelPost' })

export type ProjectModelPost = z.infer<typeof ProjectModelPostSchema>

export const SimpleIncludeSchema = z
  .object({ include: z.boolean().default(false).exactOptional() })
  .meta({ ref: 'SimpleInclude' })

export type SimpleInclude = z.infer<typeof SimpleIncludeSchema>

export const ReportModelPostSchema = z
  .object({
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
  .meta({ ref: 'ReportModelPost' })

export type ReportModelPost = z.infer<typeof ReportModelPostSchema>

export const ReportModelFullGenerateSchema = z
  .intersection(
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
  .meta({ ref: 'ReportModelFullGenerate' })

export type ReportModelFullGenerate = z.infer<typeof ReportModelFullGenerateSchema>

export const ReportModelGetSchema = z
  .intersection(ReportModelPostSchema, z.object({ id: z.string() }))
  .meta({ ref: 'ReportModelGet' })

export type ReportModelGet = z.infer<typeof ReportModelGetSchema>

export const ResetPasswordModelPostSchema = z
  .object({
    new_password: z.string().meta({ description: "the new user's password" }).exactOptional(),
    token: z.string().meta({ description: 'the token to reset the password' }).exactOptional(),
    user_name: z.string().meta({ description: 'the username' }).exactOptional(),
  })
  .meta({ ref: 'ResetPasswordModelPost' })

export type ResetPasswordModelPost = z.infer<typeof ResetPasswordModelPostSchema>

export const ReviewSettingsModelGetSchema = z
  .object({
    default_zoom: z.object({}).exactOptional(),
    first_toolbar: z.object({}).exactOptional(),
    lock_expiry: z.object({}).exactOptional(),
    review_options: z.object({}).exactOptional(),
    second_toolbar: z.object({}).exactOptional(),
  })
  .meta({ ref: 'ReviewSettingsModelGet' })

export type ReviewSettingsModelGet = z.infer<typeof ReviewSettingsModelGetSchema>

export const ReviewSettingsModelPatchSchema = z
  .object({
    scope: z.string().exactOptional(),
    settings: ReviewSettingsModelGetSchema.exactOptional(),
  })
  .meta({ ref: 'ReviewSettingsModelPatch' })

export type ReviewSettingsModelPatch = z.infer<typeof ReviewSettingsModelPatchSchema>

export const RoleModelPostSchema = z
  .object({ name: z.string(), permissions: PermissionsModelSchema })
  .meta({ ref: 'RoleModelPost' })

export type RoleModelPost = z.infer<typeof RoleModelPostSchema>

export const RoleModelGetSchema = z
  .intersection(RoleModelPostSchema, z.object({ id: z.string() }))
  .meta({ ref: 'RoleModelGet' })

export type RoleModelGet = z.infer<typeof RoleModelGetSchema>

export const RoleModelPatchSchema = z
  .object({ name: z.string().exactOptional(), permissions: PermissionsModelSchema.exactOptional() })
  .meta({ ref: 'RoleModelPatch' })

export type RoleModelPatch = z.infer<typeof RoleModelPatchSchema>

export const RuleConfigModelSchema = z
  .object({ rule_config: z.object({}).exactOptional() })
  .meta({ ref: 'RuleConfigModel' })

export type RuleConfigModel = z.infer<typeof RuleConfigModelSchema>

export const RuleConfigModelGetSchema = z
  .intersection(RuleConfigModelSchema, z.object({ scope: z.string() }))
  .meta({ ref: 'RuleConfigModelGet' })

export type RuleConfigModelGet = z.infer<typeof RuleConfigModelGetSchema>

export const SamplingModelPatchSchema = z
  .object({
    auto_reject_FFR: z.int().exactOptional(),
    auto_submit_FFR: z.int().exactOptional(),
    second_pass_FFR: z.int().exactOptional(),
    second_pass_STP: z.int().exactOptional(),
  })
  .meta({ ref: 'SamplingModelPatch' })

export type SamplingModelPatch = z.infer<typeof SamplingModelPatchSchema>

export const SamplingModelGetSchema = z
  .intersection(SamplingModelPatchSchema, z.object({ scope: z.string() }))
  .meta({ ref: 'SamplingModelGet' })

export type SamplingModelGet = z.infer<typeof SamplingModelGetSchema>

export const SectionAtomSchema = z
  .object({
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
  .meta({ ref: 'SectionAtom' })

export type SectionAtom = z.infer<typeof SectionAtomSchema>

export const ThresholdModelSchema = z
  .object({
    annotations: z.object({}).exactOptional(),
    lines: z.object({}).exactOptional(),
    sections: z.object({}).exactOptional(),
  })
  .meta({ ref: 'ThresholdModel' })

export type ThresholdModel = z.infer<typeof ThresholdModelSchema>

export const SettingThresholdModelPatchSchema = z
  .object({ thresholds: ThresholdModelSchema.exactOptional() })
  .meta({ ref: 'SettingThresholdModelPatch' })

export type SettingThresholdModelPatch = z.infer<typeof SettingThresholdModelPatchSchema>

export const SettingThresholdModelGetSchema = z
  .intersection(
    SettingThresholdModelPatchSchema,
    z.object({ scope: z.string().default('').exactOptional() }),
  )
  .meta({ ref: 'SettingThresholdModelGet' })

export type SettingThresholdModelGet = z.infer<typeof SettingThresholdModelGetSchema>

export const SsoConfigModelSchema = z
  .object({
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
  .meta({ ref: 'SsoConfigModel' })

export type SsoConfigModel = z.infer<typeof SsoConfigModelSchema>

export const SsoConfigModelGetSchema = z
  .object({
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
  .meta({ ref: 'SsoConfigModelGet' })

export type SsoConfigModelGet = z.infer<typeof SsoConfigModelGetSchema>

export const SsoModelSchema = z
  .object({
    token: z
      .string()
      .meta({ description: 'the access token (JWT for oauth or SAML response)' })
      .exactOptional(),
    type: z
      .enum(['oauth', 'saml'])
      .meta({ description: 'the type of SSO token', examples: ['oauth'] })
      .exactOptional(),
  })
  .meta({ ref: 'SsoModel' })

export type SsoModel = z.infer<typeof SsoModelSchema>

export const StatusDataPostSchema = z
  .object({
    escalate: StateModelGetSchema.exactOptional(),
    last_version: z.string().exactOptional(),
    lock: StateModelGetSchema.exactOptional(),
    opened_by: StateModelGetSchema.exactOptional(),
    reject: StateModelGetSchema.exactOptional(),
    status_data: StatusDataModelSchema.exactOptional(),
    submitted: StateModelGetSchema.exactOptional(),
    timings: TimingsModelGetSchema.exactOptional(),
  })
  .meta({ ref: 'StatusDataPost' })

export type StatusDataPost = z.infer<typeof StatusDataPostSchema>

export const ColumnBoundSchema = z
  .object({
    field_name: z.string().exactOptional(),
    x_bounds: z.array(z.int()).length(2).exactOptional(),
  })
  .meta({ ref: 'column_bound' })

export type ColumnBound = z.infer<typeof ColumnBoundSchema>

export const TableAnnotationPostSchema = z
  .object({
    bottom_right: z.array(z.int()).length(3).exactOptional(),
    columns: z.array(ColumnBoundSchema).exactOptional(),
    first_row_y_bounds: z.array(z.int()).length(2).exactOptional(),
    header_bottom_y: z.int().exactOptional(),
    name: z.string().exactOptional(),
    top_left: z.array(z.int()).length(3).exactOptional(),
  })
  .meta({ ref: 'TableAnnotationPost' })

export type TableAnnotationPost = z.infer<typeof TableAnnotationPostSchema>

export const TagFieldModelGetSchema = z
  .object({ tag_fields: z.object({}).exactOptional() })
  .meta({ ref: 'TagFieldModelGet' })

export type TagFieldModelGet = z.infer<typeof TagFieldModelGetSchema>

export const TenantModelGetSchema = z.object({ id: z.string() }).meta({ ref: 'TenantModelGet' })

export type TenantModelGet = z.infer<typeof TenantModelGetSchema>

export const TenantModelPatchSchema = z
  .object({ code: z.int().exactOptional(), email: z.string().exactOptional() })
  .meta({ ref: 'TenantModelPatch' })

export type TenantModelPatch = z.infer<typeof TenantModelPatchSchema>

export const TokenModelBaseSchema = z
  .object({
    roles: z.array(TokenRoleModelSchema).meta({ description: 'the user roles' }).exactOptional(),
    username: z.string().meta({ description: 'the user username' }),
  })
  .meta({ ref: 'TokenModelBase' })

export type TokenModelBase = z.infer<typeof TokenModelBaseSchema>

export const TokenReplyModelSchema = z
  .object({ authentication_token: z.string() })
  .meta({ ref: 'TokenReplyModel' })

export type TokenReplyModel = z.infer<typeof TokenReplyModelSchema>

export const UserRoleModelSchema = z
  .object({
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
  .meta({ ref: 'UserRoleModel' })

export type UserRoleModel = z.infer<typeof UserRoleModelSchema>

export const UserModelGetSchema = z
  .object({
    active: z.boolean().meta({ description: 'Inactive users have to reset their password first' }),
    confirmed_at: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.string(),
    roles: z.array(UserRoleModelSchema).meta({ description: 'the user roles' }),
    username: z.string().meta({ description: 'the user username' }),
  })
  .meta({ ref: 'UserModelGet' })

export type UserModelGet = z.infer<typeof UserModelGetSchema>

export const UserRoleModelPatchSchema = z
  .object({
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
  .meta({ ref: 'UserRoleModelPatch' })

export type UserRoleModelPatch = z.infer<typeof UserRoleModelPatchSchema>

export const UserModelPatchSchema = z
  .object({
    roles: z
      .array(UserRoleModelPatchSchema)
      .meta({ description: 'the user roles' })
      .exactOptional(),
    username: z.string().meta({ description: 'the user username' }).exactOptional(),
  })
  .meta({ ref: 'UserModelPatch' })

export type UserModelPatch = z.infer<typeof UserModelPatchSchema>

export const UserModelPostSchema = z
  .object({
    active: z.boolean().meta({ description: 'Inactive users have to reset their password first' }),
    password: z.string().meta({ description: 'the user password' }).exactOptional(),
    roles: z.array(UserRoleModelSchema).meta({ description: 'the user roles' }),
    username: z.string().meta({ description: 'the user username' }),
  })
  .meta({ ref: 'UserModelPost' })

export type UserModelPost = z.infer<typeof UserModelPostSchema>

export const VersionCompareSchema = z
  .object({ cmp_version_1: z.string(), cmp_version_2: z.string(), name: z.string() })
  .meta({ ref: 'VersionCompare' })

export type VersionCompare = z.infer<typeof VersionCompareSchema>

export const AnnotationsSchema = z
  .object({ string: z.array(EvaluationAtomSchema).exactOptional() })
  .meta({ ref: 'annotations' })

export type Annotations = z.infer<typeof AnnotationsSchema>

export const CellsSchema = z
  .object({ string: EvaluationAtomSchema.exactOptional() })
  .meta({ ref: 'cells' })

export type Cells = z.infer<typeof CellsSchema>

export const LinesSchema = z
  .object({ string: z.array(CellsSchema).exactOptional() })
  .meta({ ref: 'lines' })

export type Lines = z.infer<typeof LinesSchema>

export const VersionPostSchema = z
  .object({
    annotations: AnnotationsSchema.exactOptional(),
    cmp_version: z.string().exactOptional(),
    evaluate: z.boolean().default(true).exactOptional(),
    lines: LinesSchema.exactOptional(),
    name: z.string().exactOptional(),
    sections: z.array(SectionAtomSchema).exactOptional(),
  })
  .meta({ ref: 'VersionPost' })

export type VersionPost = z.infer<typeof VersionPostSchema>

export const WorkflowModelSchema = z
  .object({
    graph: z.object({}).exactOptional(),
    links: z.object({}).exactOptional(),
    nodes: z.object({}).exactOptional(),
  })
  .meta({ ref: 'WorkflowModel' })

export type WorkflowModel = z.infer<typeof WorkflowModelSchema>

export const DictionarySchema = z.object({}).meta({ ref: 'dictionary' })

export type Dictionary = z.infer<typeof DictionarySchema>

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
      schema: resolver(z.object({ file: z.file().meta({ description: 'File to handle' }) })),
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
