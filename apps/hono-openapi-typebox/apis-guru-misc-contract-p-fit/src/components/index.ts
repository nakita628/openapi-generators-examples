import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const TokenRoleModelSchema = Type.Object(
  {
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
  },
  { ref: 'TokenRoleModel' },
)

export type TokenRoleModel = Static<typeof TokenRoleModelSchema>

export const APIKeyModelSchema = Type.Object(
  {
    active: Type.Boolean({ description: 'Is the API Key active or not' }),
    expire_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date at which the API Key will expire',
      }),
    ),
    roles: Type.Optional(Type.Array(TokenRoleModelSchema, { description: 'the user roles' })),
    token: Type.String({ description: 'Token value' }),
    user: Type.String({ description: 'Bearer user' }),
  },
  { ref: 'APIKeyModel' },
)

export type APIKeyModel = Static<typeof APIKeyModelSchema>

export const APIKeyRequestSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Is the API Key active or not' })),
    expire_at: Type.Optional(Type.String({ format: 'date-time', description: 'Expiration date' })),
    roles: Type.Array(TokenRoleModelSchema, { description: 'Roles to grant to this token bearer' }),
    user: Type.String({ description: 'User to give to the bearer' }),
  },
  { ref: 'APIKeyRequest', additionalProperties: false },
)

export type APIKeyRequest = Static<typeof APIKeyRequestSchema>

export const FilterOIdModelDocSchema = Type.Object(
  {
    $oid: Type.Optional(
      Type.String({
        pattern: '[A-z0-9]',
        minLength: 24,
        maxLength: 24,
        description: 'Document ID',
        examples: ['abcdef123456789abcdef123'],
      }),
    ),
  },
  { ref: 'Filter_OId_Model_Doc' },
)

export type FilterOIdModelDoc = Static<typeof FilterOIdModelDocSchema>

export const FilterOIdModelSchema = Type.Object(
  {
    $oid: Type.Optional(
      Type.String({
        pattern: '[A-z0-9]',
        minLength: 24,
        maxLength: 24,
        description: 'Inbox ID',
        examples: ['abcdef123456789abcdef123'],
      }),
    ),
  },
  { ref: 'Filter_OId_Model' },
)

export type FilterOIdModel = Static<typeof FilterOIdModelSchema>

export const FilterOIdListModelSchema = Type.Object(
  { $in: Type.Optional(Type.Array(FilterOIdModelSchema)) },
  { ref: 'Filter_OId_List_Model' },
)

export type FilterOIdListModel = Static<typeof FilterOIdListModelSchema>

export const FilterTimingsFieldModelSchema = Type.Object(
  { timeFrom: Type.Optional(Type.String()), timeTo: Type.Optional(Type.String()) },
  { ref: 'Filter_Timings_Field_Model' },
)

export type FilterTimingsFieldModel = Static<typeof FilterTimingsFieldModelSchema>

export const FilterTimeModelSchema = Type.Object(
  {
    $gt: Type.Optional(Type.String({ format: 'date-time' })),
    $gte: Type.Optional(Type.String({ format: 'date-time' })),
    $lt: Type.Optional(Type.String({ format: 'date-time' })),
    $lte: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Filter_Time_Model' },
)

export type FilterTimeModel = Static<typeof FilterTimeModelSchema>

export const FilterTimingsModelSchema = Type.Object(
  {
    done_time: Type.Optional(FilterTimeModelSchema),
    feedback_time: Type.Optional(FilterTimeModelSchema),
    receive_time: Type.Optional(FilterTimeModelSchema),
    review_start_time: Type.Optional(FilterTimeModelSchema),
    start_time: Type.Optional(FilterTimeModelSchema),
  },
  { ref: 'Filter_Timings_Model' },
)

export type FilterTimingsModel = Static<typeof FilterTimingsModelSchema>

export const FilterModelSchema = Type.Object(
  {
    _id: Type.Optional(FilterOIdModelDocSchema),
    inbox: Type.Optional(FilterOIdListModelSchema),
    timing_fields: Type.Optional(FilterTimingsFieldModelSchema),
    timings: Type.Optional(FilterTimingsModelSchema),
  },
  { ref: 'FilterModel' },
)

export type FilterModel = Static<typeof FilterModelSchema>

export const AggregationPipelinePostSchema = Type.Object(
  {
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
  },
  { ref: 'AggregationPipelinePost' },
)

export type AggregationPipelinePost = Static<typeof AggregationPipelinePostSchema>

export const AnnotationOptionsSchema = Type.Object(
  {
    add_text: Type.Optional(Type.Boolean({ default: false })),
    include: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'AnnotationOptions' },
)

export type AnnotationOptions = Static<typeof AnnotationOptionsSchema>

export const AuthModelSchema = Type.Object(
  {
    password: Type.String({ description: 'the user password' }),
    username: Type.String({ description: 'the user username' }),
  },
  { ref: 'AuthModel' },
)

export type AuthModel = Static<typeof AuthModelSchema>

export const ChangePasswordModelPostSchema = Type.Object(
  {
    new_password: Type.Optional(Type.String({ description: "the new user's password" })),
    old_password: Type.Optional(Type.String({ description: "the old user's password" })),
  },
  { ref: 'ChangePasswordModelPost' },
)

export type ChangePasswordModelPost = Static<typeof ChangePasswordModelPostSchema>

export const SequenceColumnsAtomModelSchema = Type.Object(
  {
    checked: Type.Optional(Type.Boolean()),
    field: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
  },
  { ref: 'SequenceColumnsAtomModel' },
)

export type SequenceColumnsAtomModel = Static<typeof SequenceColumnsAtomModelSchema>

export const ColumnsHeadersSchema = Type.Object(
  {
    columns_headers: Type.Optional(Type.Array(SequenceColumnsAtomModelSchema)),
    inline_headers: Type.Optional(Type.Array(SequenceColumnsAtomModelSchema)),
  },
  { ref: 'ColumnsHeaders' },
)

export type ColumnsHeaders = Static<typeof ColumnsHeadersSchema>

export const RoutingAtomSchema = Type.Object(
  { and_conditions: Type.Optional(Type.Object({})), target: Type.Optional(Type.String()) },
  { ref: 'RoutingAtom' },
)

export type RoutingAtom = Static<typeof RoutingAtomSchema>

export const ConnectionModelPostSchema = Type.Object(
  {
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
  },
  { ref: 'ConnectionModelPost' },
)

export type ConnectionModelPost = Static<typeof ConnectionModelPostSchema>

export const ConnectionModelGetSchema = Type.Intersect(
  [ConnectionModelPostSchema, Type.Object({ id: Type.String() })],
  { ref: 'ConnectionModelGet' },
)

export type ConnectionModelGet = Static<typeof ConnectionModelGetSchema>

export const CustomAtomSchema = Type.Object({}, { ref: 'CustomAtom' })

export type CustomAtom = Static<typeof CustomAtomSchema>

export const ExcelAtomSchema = Type.Object(
  {
    add_automation_blockers: Type.Optional(Type.Boolean({ examples: [false] })),
    add_confidence: Type.Optional(Type.Boolean({ examples: [false] })),
    add_text: Type.Optional(Type.Boolean({ examples: [true] })),
    enable_key_value: Type.Boolean({ examples: [false] }),
    multiple_value_separator: Type.Optional(
      Type.String({ minLength: 1, maxLength: 1, examples: [';'] }),
    ),
  },
  { ref: 'ExcelAtom' },
)

export type ExcelAtom = Static<typeof ExcelAtomSchema>

export const FilterAtomSchema = Type.Object(
  {
    end_date: Type.Optional(Type.String({ format: 'date-time' })),
    list: Type.Optional(Type.Array(Type.String())),
    start_date: Type.Optional(Type.String({ format: 'date-time' })),
    type: Type.Union([Type.Literal('project'), Type.Literal('inbox'), Type.Literal('document')], {
      examples: ['project'],
    }),
  },
  { ref: 'FilterAtom' },
)

export type FilterAtom = Static<typeof FilterAtomSchema>

export const CustomOutputPostSchema = Type.Object(
  {
    custom: Type.Optional(CustomAtomSchema),
    excel: Type.Optional(ExcelAtomSchema),
    filter: Type.Optional(FilterAtomSchema),
  },
  { ref: 'CustomOutputPost' },
)

export type CustomOutputPost = Static<typeof CustomOutputPostSchema>

export const DashboardSettingsModelGetSchema = Type.Object(
  {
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
  },
  { ref: 'DashboardSettingsModelGet' },
)

export type DashboardSettingsModelGet = Static<typeof DashboardSettingsModelGetSchema>

export const DashboardSettingsModelPatchSchema = Type.Object(
  { scope: Type.Optional(Type.String()), settings: Type.Optional(DashboardSettingsModelGetSchema) },
  { ref: 'DashboardSettingsModelPatch' },
)

export type DashboardSettingsModelPatch = Static<typeof DashboardSettingsModelPatchSchema>

export const DataRetentionAtomModelSchema = Type.Object(
  {
    age: Type.Optional(Type.Integer({ examples: [30], default: -1 })),
    how: Type.Optional(
      Type.Union([Type.Literal('FULL'), Type.Literal('SOURCE_FILES')], {
        examples: ['FULL'],
        default: 'FULL',
      }),
    ),
    what: Type.Optional(
      Type.Union([Type.Literal('ALL'), Type.Literal('DONE')], {
        examples: ['ALL'],
        default: 'ALL',
      }),
    ),
  },
  { ref: 'DataRetentionAtomModel' },
)

export type DataRetentionAtomModel = Static<typeof DataRetentionAtomModelSchema>

export const ScopeModelSchema = Type.Object(
  { id: Type.Optional(Type.String()), level: Type.Optional(Type.String()) },
  { ref: 'ScopeModel' },
)

export type ScopeModel = Static<typeof ScopeModelSchema>

export const DataRetentionModelSchema = Type.Object(
  {
    scope: Type.Optional(ScopeModelSchema),
    settings: Type.Optional(Type.Array(DataRetentionAtomModelSchema)),
  },
  { ref: 'DataRetentionModel' },
)

export type DataRetentionModel = Static<typeof DataRetentionModelSchema>

export const DataRetentionModelPatchSchema = Type.Object(
  { settings: Type.Optional(Type.Array(DataRetentionAtomModelSchema)) },
  { ref: 'DataRetentionModelPatch' },
)

export type DataRetentionModelPatch = Static<typeof DataRetentionModelPatchSchema>

export const DocumentIdsSchema = Type.Object(
  {
    document_ids: Type.Optional(
      Type.Array(Type.String({ examples: ['abcdef123456789abcdef123'] })),
    ),
  },
  { ref: 'DocumentIds' },
)

export type DocumentIds = Static<typeof DocumentIdsSchema>

export const StateModelGetSchema = Type.Object(
  {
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
  },
  { ref: 'StateModelGet' },
)

export type StateModelGet = Static<typeof StateModelGetSchema>

export const FileModelGetSchema = Type.Object(
  {
    embedded_attachment: Type.Optional(Type.Boolean()),
    filehash: Type.Optional(Type.String()),
    filename: Type.Optional(Type.String()),
    leaf: Type.Optional(Type.Boolean()),
    page: Type.Optional(Type.Integer()),
    page_count: Type.Optional(Type.Integer()),
  },
  { ref: 'FileModelGet' },
)

export type FileModelGet = Static<typeof FileModelGetSchema>

export const StatusDataModelSchema = Type.Object(
  {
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
  },
  { ref: 'StatusDataModel' },
)

export type StatusDataModel = Static<typeof StatusDataModelSchema>

export const TimingsModelGetSchema = Type.Object(
  {
    done_time: Type.Optional(Type.String({ format: 'date-time' })),
    feedback_time: Type.Optional(Type.String({ format: 'date-time' })),
    processing_period: Type.Optional(Type.Number()),
    receive_time: Type.Optional(Type.String({ format: 'date-time' })),
    start_time: Type.Optional(Type.String({ format: 'date-time' })),
    submit_time: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'TimingsModelGet' },
)

export type TimingsModelGet = Static<typeof TimingsModelGetSchema>

export const DocumentModelGetSchema = Type.Object(
  {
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
  },
  { ref: 'DocumentModelGet' },
)

export type DocumentModelGet = Static<typeof DocumentModelGetSchema>

export const DocumentModelPaginatedSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer({ description: 'Current page number' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    results: Type.Optional(Type.Array(DocumentModelGetSchema)),
    total: Type.Optional(Type.Integer({ description: 'Total number of results' })),
  },
  { ref: 'DocumentModelPaginated' },
)

export type DocumentModelPaginated = Static<typeof DocumentModelPaginatedSchema>

export const DocumentTypeModelSchema = Type.Object(
  { display_name: Type.Optional(Type.String()), field_name: Type.String() },
  { ref: 'DocumentTypeModel' },
)

export type DocumentTypeModel = Static<typeof DocumentTypeModelSchema>

export const DocumentTypeModelGetSchema = Type.Object(
  { document_types: Type.Optional(Type.Array(DocumentTypeModelSchema)) },
  { ref: 'DocumentTypeModelGet' },
)

export type DocumentTypeModelGet = Static<typeof DocumentTypeModelGetSchema>

export const EnrichmentModelPostSchema = Type.Object({}, { ref: 'EnrichmentModelPost' })

export type EnrichmentModelPost = Static<typeof EnrichmentModelPostSchema>

export const EvaluationAtomSchema = Type.Object(
  {
    gold: Type.String(),
    text: Type.String(),
    textual_coord: Type.Array(Type.Integer(), { minItems: 6, maxItems: 6 }),
    visual_coord: Type.Optional(Type.Array(Type.Integer(), { minItems: 6, maxItems: 6 })),
  },
  { ref: 'EvaluationAtom' },
)

export type EvaluationAtom = Static<typeof EvaluationAtomSchema>

export const EvaluationsOptionsSchema = Type.Object(
  {
    additional_column: Type.Optional(Type.String()),
    include: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'EvaluationsOptions' },
)

export type EvaluationsOptions = Static<typeof EvaluationsOptionsSchema>

export const ExtraModelSchema = Type.Object(
  {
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
  },
  { ref: 'ExtraModel' },
)

export type ExtraModel = Static<typeof ExtraModelSchema>

export const SpanDictModelSchema = Type.Object(
  { '*': Type.Optional(Type.Record(Type.String(), Type.String())) },
  { ref: 'SpanDictModel' },
)

export type SpanDictModel = Static<typeof SpanDictModelSchema>

export const FieldSettingsModelSchema = Type.Object(
  {
    default_value: Type.Optional(Type.String()),
    expected_pattern: Type.Optional(Type.String()),
    nested_field_patterns: Type.Optional(SpanDictModelSchema),
    override_default_patterns: Type.Optional(Type.Boolean()),
  },
  { ref: 'FieldSettingsModel' },
)

export type FieldSettingsModel = Static<typeof FieldSettingsModelSchema>

export const FieldSettingsDictModelSchema = Type.Object(
  { '*': Type.Optional(Type.Record(Type.String(), FieldSettingsModelSchema)) },
  { ref: 'FieldSettingsDictModel' },
)

export type FieldSettingsDictModel = Static<typeof FieldSettingsDictModelSchema>

export const FieldsInMetadataSchema = Type.Object(
  {
    annotations: Type.Optional(Type.Array(Type.String())),
    lines: Type.Optional(Type.Array(Type.String())),
    meta_information: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'FieldsInMetadata' },
)

export type FieldsInMetadata = Static<typeof FieldsInMetadataSchema>

export const OptionModelSchema = Type.Object(
  { active: Type.Boolean(), display_name: Type.Optional(Type.String()), name: Type.String() },
  { ref: 'OptionModel' },
)

export type OptionModel = Static<typeof OptionModelSchema>

export const LabelModelSchema = Type.Object(
  {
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
  },
  { ref: 'LabelModel' },
)

export type LabelModel = Static<typeof LabelModelSchema>

export const SectionModelSchema = Type.Object(
  { name: Type.String(), page: Type.Integer() },
  { ref: 'SectionModel' },
)

export type SectionModel = Static<typeof SectionModelSchema>

export const TableModelSchema = Type.Object(
  {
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
  },
  { ref: 'TableModel' },
)

export type TableModel = Static<typeof TableModelSchema>

export const FormatModelGetSchema = Type.Object(
  {
    document_types: Type.Optional(Type.Array(DocumentTypeModelSchema)),
    id: Type.String(),
    labels: Type.Optional(Type.Array(LabelModelSchema)),
    name: Type.Optional(Type.String()),
    separators: Type.Optional(Type.Array(SectionModelSchema, { default: [] })),
    table_types: Type.Optional(Type.Array(TableModelSchema)),
  },
  { ref: 'FormatModelGet' },
)

export type FormatModelGet = Static<typeof FormatModelGetSchema>

export const FormatModelPatchSchema = Type.Object(
  {
    display_name: Type.Optional(Type.String()),
    document_types: Type.Optional(Type.Array(DocumentTypeModelSchema)),
    labels: Type.Optional(Type.Array(LabelModelSchema)),
    name: Type.Optional(Type.String()),
    separators: Type.Optional(Type.Array(SectionModelSchema, { default: [] })),
    table_types: Type.Optional(Type.Array(TableModelSchema)),
  },
  { ref: 'FormatModelPatch' },
)

export type FormatModelPatch = Static<typeof FormatModelPatchSchema>

export const FormatModelPostSchema = Type.Object(
  {
    display_name: Type.Optional(Type.String()),
    document_types: Type.Optional(Type.Array(DocumentTypeModelSchema)),
    labels: Type.Array(LabelModelSchema),
    name: Type.String(),
    separators: Type.Optional(Type.Array(SectionModelSchema, { default: [] })),
    table_types: Type.Optional(Type.Array(TableModelSchema)),
  },
  { ref: 'FormatModelPost' },
)

export type FormatModelPost = Static<typeof FormatModelPostSchema>

export const InboxModelPostSchema = Type.Object(
  {
    name: Type.String(),
    project: Type.String({
      pattern: '[A-z0-9]',
      minLength: 24,
      maxLength: 24,
      examples: ['abcdef123456789abcdef123'],
    }),
  },
  { ref: 'InboxModelPost' },
)

export type InboxModelPost = Static<typeof InboxModelPostSchema>

export const InboxModelGetSchema = Type.Intersect(
  [InboxModelPostSchema, Type.Object({ id: Type.String() })],
  { ref: 'InboxModelGet' },
)

export type InboxModelGet = Static<typeof InboxModelGetSchema>

export const InboxModelPatchSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    project: Type.Optional(
      Type.String({
        pattern: '[A-z0-9]',
        minLength: 24,
        maxLength: 24,
        examples: ['abcdef123456789abcdef123'],
      }),
    ),
  },
  { ref: 'InboxModelPatch' },
)

export type InboxModelPatch = Static<typeof InboxModelPatchSchema>

export const IntegrationModelGetSchema = Type.Object(
  {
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
  },
  { ref: 'IntegrationModelGet' },
)

export type IntegrationModelGet = Static<typeof IntegrationModelGetSchema>

export const KeyValyePairSettingsModelSchema = Type.Object(
  {
    classification_cutoff: Type.Optional(Type.Integer()),
    rule_config: Type.Optional(Type.Object({})),
    splitting_cutoff: Type.Optional(Type.Integer()),
    uer_pre_config: Type.Optional(Type.Object({})),
  },
  { ref: 'KeyValyePairSettingsModel' },
)

export type KeyValyePairSettingsModel = Static<typeof KeyValyePairSettingsModelSchema>

export const MetadataOptionsSchema = Type.Object(
  {
    columns: Type.Optional(Type.Array(Type.String())),
    fields: Type.Optional(FieldsInMetadataSchema),
    include: Type.Optional(Type.Boolean({ default: false })),
    rename: Type.Optional(Type.Object({})),
  },
  { ref: 'MetadataOptions' },
)

export type MetadataOptions = Static<typeof MetadataOptionsSchema>

export const PermissionsModelSchema = Type.Object(
  {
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
  },
  { ref: 'PermissionsModel' },
)

export type PermissionsModel = Static<typeof PermissionsModelSchema>

export const TableExtractionSettingsModelSchema = Type.Object(
  { field_settings: Type.Optional(FieldSettingsDictModelSchema) },
  { ref: 'TableExtractionSettingsModel' },
)

export type TableExtractionSettingsModel = Static<typeof TableExtractionSettingsModelSchema>

export const PredictorSettingModelSchema = Type.Object(
  {
    blacklist: Type.Optional(Type.Object({})),
    expected_values: Type.Optional(Type.Object({})),
    fallback: Type.Optional(Type.Object({})),
    key_value_pairs: Type.Optional(KeyValyePairSettingsModelSchema),
    table_extraction_settings: Type.Optional(TableExtractionSettingsModelSchema),
    whitelist: Type.Optional(Type.Object({})),
  },
  { ref: 'PredictorSettingModel' },
)

export type PredictorSettingModel = Static<typeof PredictorSettingModelSchema>

export const PredictorModelGetSchema = Type.Intersect(
  [PredictorSettingModelSchema, Type.Object({ scope: Type.String() })],
  { ref: 'PredictorModelGet' },
)

export type PredictorModelGet = Static<typeof PredictorModelGetSchema>

export const ProjectModelPatchSchema = Type.Object(
  {
    default_document_type: Type.Optional(
      Type.String({ description: 'This format is chosen as fallback' }),
    ),
    default_format: Type.Optional(
      Type.String({ description: 'This format is chosen as fallback' }),
    ),
    formats: Type.Optional(Type.Array(Type.String({ description: 'format IDs' }), { minItems: 1 })),
    name: Type.Optional(Type.String()),
    split_into_sections: Type.Optional(Type.Boolean()),
    sub_page_splitting: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Integer({ examples: [10] })),
  },
  { ref: 'ProjectModelPatch' },
)

export type ProjectModelPatch = Static<typeof ProjectModelPatchSchema>

export const ProjectModelPostSchema = Type.Object(
  {
    default_document_type: Type.Optional(
      Type.String({ description: 'This format is chosen as fallback' }),
    ),
    default_format: Type.Optional(
      Type.String({ description: 'This format is chosen as fallback' }),
    ),
    formats: Type.Array(Type.String({ description: 'format IDs' }), { minItems: 1 }),
    name: Type.String(),
    split_into_sections: Type.Optional(Type.Boolean({ default: true })),
    sub_page_splitting: Type.Optional(Type.Boolean({ default: false })),
    timeout: Type.Optional(Type.Integer({ examples: [10] })),
  },
  { ref: 'ProjectModelPost' },
)

export type ProjectModelPost = Static<typeof ProjectModelPostSchema>

export const SimpleIncludeSchema = Type.Object(
  { include: Type.Optional(Type.Boolean({ default: false })) },
  { ref: 'SimpleInclude' },
)

export type SimpleInclude = Static<typeof SimpleIncludeSchema>

export const ReportModelPostSchema = Type.Object(
  {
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
  },
  { ref: 'ReportModelPost' },
)

export type ReportModelPost = Static<typeof ReportModelPostSchema>

export const ReportModelFullGenerateSchema = Type.Intersect(
  [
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
  ],
  { ref: 'ReportModelFullGenerate' },
)

export type ReportModelFullGenerate = Static<typeof ReportModelFullGenerateSchema>

export const ReportModelGetSchema = Type.Intersect(
  [ReportModelPostSchema, Type.Object({ id: Type.String() })],
  { ref: 'ReportModelGet' },
)

export type ReportModelGet = Static<typeof ReportModelGetSchema>

export const ResetPasswordModelPostSchema = Type.Object(
  {
    new_password: Type.Optional(Type.String({ description: "the new user's password" })),
    token: Type.Optional(Type.String({ description: 'the token to reset the password' })),
    user_name: Type.Optional(Type.String({ description: 'the username' })),
  },
  { ref: 'ResetPasswordModelPost' },
)

export type ResetPasswordModelPost = Static<typeof ResetPasswordModelPostSchema>

export const ReviewSettingsModelGetSchema = Type.Object(
  {
    default_zoom: Type.Optional(Type.Object({})),
    first_toolbar: Type.Optional(Type.Object({})),
    lock_expiry: Type.Optional(Type.Object({})),
    review_options: Type.Optional(Type.Object({})),
    second_toolbar: Type.Optional(Type.Object({})),
  },
  { ref: 'ReviewSettingsModelGet' },
)

export type ReviewSettingsModelGet = Static<typeof ReviewSettingsModelGetSchema>

export const ReviewSettingsModelPatchSchema = Type.Object(
  { scope: Type.Optional(Type.String()), settings: Type.Optional(ReviewSettingsModelGetSchema) },
  { ref: 'ReviewSettingsModelPatch' },
)

export type ReviewSettingsModelPatch = Static<typeof ReviewSettingsModelPatchSchema>

export const RoleModelPostSchema = Type.Object(
  { name: Type.String(), permissions: PermissionsModelSchema },
  { ref: 'RoleModelPost' },
)

export type RoleModelPost = Static<typeof RoleModelPostSchema>

export const RoleModelGetSchema = Type.Intersect(
  [RoleModelPostSchema, Type.Object({ id: Type.String() })],
  { ref: 'RoleModelGet' },
)

export type RoleModelGet = Static<typeof RoleModelGetSchema>

export const RoleModelPatchSchema = Type.Object(
  { name: Type.Optional(Type.String()), permissions: Type.Optional(PermissionsModelSchema) },
  { ref: 'RoleModelPatch' },
)

export type RoleModelPatch = Static<typeof RoleModelPatchSchema>

export const RuleConfigModelSchema = Type.Object(
  { rule_config: Type.Optional(Type.Object({})) },
  { ref: 'RuleConfigModel' },
)

export type RuleConfigModel = Static<typeof RuleConfigModelSchema>

export const RuleConfigModelGetSchema = Type.Intersect(
  [RuleConfigModelSchema, Type.Object({ scope: Type.String() })],
  { ref: 'RuleConfigModelGet' },
)

export type RuleConfigModelGet = Static<typeof RuleConfigModelGetSchema>

export const SamplingModelPatchSchema = Type.Object(
  {
    auto_reject_FFR: Type.Optional(Type.Integer()),
    auto_submit_FFR: Type.Optional(Type.Integer()),
    second_pass_FFR: Type.Optional(Type.Integer()),
    second_pass_STP: Type.Optional(Type.Integer()),
  },
  { ref: 'SamplingModelPatch' },
)

export type SamplingModelPatch = Static<typeof SamplingModelPatchSchema>

export const SamplingModelGetSchema = Type.Intersect(
  [SamplingModelPatchSchema, Type.Object({ scope: Type.String() })],
  { ref: 'SamplingModelGet' },
)

export type SamplingModelGet = Static<typeof SamplingModelGetSchema>

export const SectionAtomSchema = Type.Object(
  {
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
  },
  { ref: 'SectionAtom' },
)

export type SectionAtom = Static<typeof SectionAtomSchema>

export const ThresholdModelSchema = Type.Object(
  {
    annotations: Type.Optional(Type.Object({})),
    lines: Type.Optional(Type.Object({})),
    sections: Type.Optional(Type.Object({})),
  },
  { ref: 'ThresholdModel' },
)

export type ThresholdModel = Static<typeof ThresholdModelSchema>

export const SettingThresholdModelPatchSchema = Type.Object(
  { thresholds: Type.Optional(ThresholdModelSchema) },
  { ref: 'SettingThresholdModelPatch' },
)

export type SettingThresholdModelPatch = Static<typeof SettingThresholdModelPatchSchema>

export const SettingThresholdModelGetSchema = Type.Intersect(
  [
    SettingThresholdModelPatchSchema,
    Type.Object({ scope: Type.Optional(Type.String({ default: '' })) }),
  ],
  { ref: 'SettingThresholdModelGet' },
)

export type SettingThresholdModelGet = Static<typeof SettingThresholdModelGetSchema>

export const SsoConfigModelSchema = Type.Object(
  {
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
  },
  { ref: 'SsoConfigModel' },
)

export type SsoConfigModel = Static<typeof SsoConfigModelSchema>

export const SsoConfigModelGetSchema = Type.Object(
  {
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
  },
  { ref: 'SsoConfigModelGet' },
)

export type SsoConfigModelGet = Static<typeof SsoConfigModelGetSchema>

export const SsoModelSchema = Type.Object(
  {
    token: Type.Optional(
      Type.String({ description: 'the access token (JWT for oauth or SAML response)' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('oauth'), Type.Literal('saml')], {
        description: 'the type of SSO token',
        examples: ['oauth'],
      }),
    ),
  },
  { ref: 'SsoModel' },
)

export type SsoModel = Static<typeof SsoModelSchema>

export const StatusDataPostSchema = Type.Object(
  {
    escalate: Type.Optional(StateModelGetSchema),
    last_version: Type.Optional(Type.String()),
    lock: Type.Optional(StateModelGetSchema),
    opened_by: Type.Optional(StateModelGetSchema),
    reject: Type.Optional(StateModelGetSchema),
    status_data: Type.Optional(StatusDataModelSchema),
    submitted: Type.Optional(StateModelGetSchema),
    timings: Type.Optional(TimingsModelGetSchema),
  },
  { ref: 'StatusDataPost' },
)

export type StatusDataPost = Static<typeof StatusDataPostSchema>

export const ColumnBoundSchema = Type.Object(
  {
    field_name: Type.Optional(Type.String()),
    x_bounds: Type.Optional(Type.Array(Type.Integer(), { minItems: 2, maxItems: 2 })),
  },
  { ref: 'column_bound' },
)

export type ColumnBound = Static<typeof ColumnBoundSchema>

export const TableAnnotationPostSchema = Type.Object(
  {
    bottom_right: Type.Optional(Type.Array(Type.Integer(), { minItems: 3, maxItems: 3 })),
    columns: Type.Optional(Type.Array(ColumnBoundSchema)),
    first_row_y_bounds: Type.Optional(Type.Array(Type.Integer(), { minItems: 2, maxItems: 2 })),
    header_bottom_y: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    top_left: Type.Optional(Type.Array(Type.Integer(), { minItems: 3, maxItems: 3 })),
  },
  { ref: 'TableAnnotationPost' },
)

export type TableAnnotationPost = Static<typeof TableAnnotationPostSchema>

export const TagFieldModelGetSchema = Type.Object(
  { tag_fields: Type.Optional(Type.Object({})) },
  { ref: 'TagFieldModelGet' },
)

export type TagFieldModelGet = Static<typeof TagFieldModelGetSchema>

export const TenantModelGetSchema = Type.Object({ id: Type.String() }, { ref: 'TenantModelGet' })

export type TenantModelGet = Static<typeof TenantModelGetSchema>

export const TenantModelPatchSchema = Type.Object(
  { code: Type.Optional(Type.Integer()), email: Type.Optional(Type.String()) },
  { ref: 'TenantModelPatch' },
)

export type TenantModelPatch = Static<typeof TenantModelPatchSchema>

export const TokenModelBaseSchema = Type.Object(
  {
    roles: Type.Optional(Type.Array(TokenRoleModelSchema, { description: 'the user roles' })),
    username: Type.String({ description: 'the user username' }),
  },
  { ref: 'TokenModelBase' },
)

export type TokenModelBase = Static<typeof TokenModelBaseSchema>

export const TokenReplyModelSchema = Type.Object(
  { authentication_token: Type.String() },
  { ref: 'TokenReplyModel' },
)

export type TokenReplyModel = Static<typeof TokenReplyModelSchema>

export const UserRoleModelSchema = Type.Object(
  {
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
  },
  { ref: 'UserRoleModel' },
)

export type UserRoleModel = Static<typeof UserRoleModelSchema>

export const UserModelGetSchema = Type.Object(
  {
    active: Type.Boolean({ description: 'Inactive users have to reset their password first' }),
    confirmed_at: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.String(),
    roles: Type.Array(UserRoleModelSchema, { description: 'the user roles' }),
    username: Type.String({ description: 'the user username' }),
  },
  { ref: 'UserModelGet' },
)

export type UserModelGet = Static<typeof UserModelGetSchema>

export const UserRoleModelPatchSchema = Type.Object(
  {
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
  },
  { ref: 'UserRoleModelPatch' },
)

export type UserRoleModelPatch = Static<typeof UserRoleModelPatchSchema>

export const UserModelPatchSchema = Type.Object(
  {
    roles: Type.Optional(Type.Array(UserRoleModelPatchSchema, { description: 'the user roles' })),
    username: Type.Optional(Type.String({ description: 'the user username' })),
  },
  { ref: 'UserModelPatch' },
)

export type UserModelPatch = Static<typeof UserModelPatchSchema>

export const UserModelPostSchema = Type.Object(
  {
    active: Type.Boolean({ description: 'Inactive users have to reset their password first' }),
    password: Type.Optional(Type.String({ description: 'the user password' })),
    roles: Type.Array(UserRoleModelSchema, { description: 'the user roles' }),
    username: Type.String({ description: 'the user username' }),
  },
  { ref: 'UserModelPost' },
)

export type UserModelPost = Static<typeof UserModelPostSchema>

export const VersionCompareSchema = Type.Object(
  { cmp_version_1: Type.String(), cmp_version_2: Type.String(), name: Type.String() },
  { ref: 'VersionCompare' },
)

export type VersionCompare = Static<typeof VersionCompareSchema>

export const AnnotationsSchema = Type.Object(
  { string: Type.Optional(Type.Array(EvaluationAtomSchema)) },
  { ref: 'annotations' },
)

export type Annotations = Static<typeof AnnotationsSchema>

export const CellsSchema = Type.Object(
  { string: Type.Optional(EvaluationAtomSchema) },
  { ref: 'cells' },
)

export type Cells = Static<typeof CellsSchema>

export const LinesSchema = Type.Object(
  { string: Type.Optional(Type.Array(CellsSchema)) },
  { ref: 'lines' },
)

export type Lines = Static<typeof LinesSchema>

export const VersionPostSchema = Type.Object(
  {
    annotations: Type.Optional(AnnotationsSchema),
    cmp_version: Type.Optional(Type.String()),
    evaluate: Type.Optional(Type.Boolean({ default: true })),
    lines: Type.Optional(LinesSchema),
    name: Type.Optional(Type.String()),
    sections: Type.Optional(Type.Array(SectionAtomSchema)),
  },
  { ref: 'VersionPost' },
)

export type VersionPost = Static<typeof VersionPostSchema>

export const WorkflowModelSchema = Type.Object(
  {
    graph: Type.Optional(Type.Object({})),
    links: Type.Optional(Type.Object({})),
    nodes: Type.Optional(Type.Object({})),
  },
  { ref: 'WorkflowModel' },
)

export type WorkflowModel = Static<typeof WorkflowModelSchema>

export const DictionarySchema = Type.Object({}, { ref: 'dictionary' })

export type Dictionary = Static<typeof DictionarySchema>

export const BasicSecurityScheme = {
  description: 'username and password',
  scheme: 'basic',
  type: 'http',
}
export const TokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const APIKeyRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIKeyRequestSchema)) } },
  required: true,
}
export const ConnectionModelPostRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ConnectionModelPostSchema)) },
  },
  required: true,
}
export const DocumentIdsRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocumentIdsSchema)) } },
  required: true,
}
export const IntegrationModelGetRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(IntegrationModelGetSchema)) },
  },
  required: true,
}
export const ReportModelPostRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportModelPostSchema)) } },
  required: true,
}
export const TokenModelBaseRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenModelBaseSchema)) } },
  required: true,
}
export const DictionaryRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DictionarySchema)) } },
  required: true,
}
export const PostStyleSheetResourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ file: Type.String({ description: 'File to handle' }) })),
      ),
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
