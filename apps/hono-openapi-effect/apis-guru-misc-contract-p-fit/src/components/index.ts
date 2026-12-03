import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const TokenRoleModelSchema = Schema.Struct({
  document_id: Schema.optionalKey(Schema.String.annotate({ description: 'limited to a document' })),
  inbox: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-z0-9]/),
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  ),
  role: Schema.String.check(
    Schema.isPattern(/[A-z0-9]/),
    Schema.makeFilter((input) => [...input].length === 24, {
      expected: 'a string of 24 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
}).annotate({ identifier: 'TokenRoleModel' })

export type TokenRoleModel = Schema.Schema.Type<typeof TokenRoleModelSchema>

export const APIKeyModelSchema = Schema.Struct({
  active: Schema.Boolean.annotate({ description: 'Is the API Key active or not' }),
  expire_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date at which the API Key will expire' }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(TokenRoleModelSchema).annotate({ description: 'the user roles' }),
  ),
  token: Schema.String.annotate({ description: 'Token value' }),
  user: Schema.String.annotate({ description: 'Bearer user' }),
}).annotate({ identifier: 'APIKeyModel' })

export type APIKeyModel = Schema.Schema.Type<typeof APIKeyModelSchema>

export const APIKeyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is the API Key active or not' }),
    ),
    expire_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Expiration date' }),
    ),
    roles: Schema.Array(TokenRoleModelSchema).annotate({
      description: 'Roles to grant to this token bearer',
    }),
    user: Schema.String.annotate({ description: 'User to give to the bearer' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['active', 'expire_at', 'roles', 'user'].includes(key)),
    ),
  )
  .annotate({ identifier: 'APIKeyRequest' })

export type APIKeyRequest = Schema.Schema.Type<typeof APIKeyRequestSchema>

export const FilterOIdModelDocSchema = Schema.Struct({
  $oid: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-z0-9]/),
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({ description: 'Document ID', jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  ),
}).annotate({ identifier: 'Filter_OId_Model_Doc' })

export type FilterOIdModelDoc = Schema.Schema.Type<typeof FilterOIdModelDocSchema>

export const FilterOIdModelSchema = Schema.Struct({
  $oid: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-z0-9]/),
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({ description: 'Inbox ID', jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  ),
}).annotate({ identifier: 'Filter_OId_Model' })

export type FilterOIdModel = Schema.Schema.Type<typeof FilterOIdModelSchema>

export const FilterOIdListModelSchema = Schema.Struct({
  $in: Schema.optionalKey(Schema.Array(FilterOIdModelSchema)),
}).annotate({ identifier: 'Filter_OId_List_Model' })

export type FilterOIdListModel = Schema.Schema.Type<typeof FilterOIdListModelSchema>

export const FilterTimingsFieldModelSchema = Schema.Struct({
  timeFrom: Schema.optionalKey(Schema.String),
  timeTo: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Filter_Timings_Field_Model' })

export type FilterTimingsFieldModel = Schema.Schema.Type<typeof FilterTimingsFieldModelSchema>

export const FilterTimeModelSchema = Schema.Struct({
  $gt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  $gte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  $lt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  $lte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'Filter_Time_Model' })

export type FilterTimeModel = Schema.Schema.Type<typeof FilterTimeModelSchema>

export const FilterTimingsModelSchema = Schema.Struct({
  done_time: Schema.optionalKey(FilterTimeModelSchema),
  feedback_time: Schema.optionalKey(FilterTimeModelSchema),
  receive_time: Schema.optionalKey(FilterTimeModelSchema),
  review_start_time: Schema.optionalKey(FilterTimeModelSchema),
  start_time: Schema.optionalKey(FilterTimeModelSchema),
}).annotate({ identifier: 'Filter_Timings_Model' })

export type FilterTimingsModel = Schema.Schema.Type<typeof FilterTimingsModelSchema>

export const FilterModelSchema = Schema.Struct({
  _id: Schema.optionalKey(FilterOIdModelDocSchema),
  inbox: Schema.optionalKey(FilterOIdListModelSchema),
  timing_fields: Schema.optionalKey(FilterTimingsFieldModelSchema),
  timings: Schema.optionalKey(FilterTimingsModelSchema),
}).annotate({ identifier: 'FilterModel' })

export type FilterModel = Schema.Schema.Type<typeof FilterModelSchema>

export const AggregationPipelinePostSchema = Schema.Struct({
  filter: Schema.optionalKey(FilterModelSchema),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['inbox'] }),
  ),
}).annotate({ identifier: 'AggregationPipelinePost' })

export type AggregationPipelinePost = Schema.Schema.Type<typeof AggregationPipelinePostSchema>

export const AnnotationOptionsSchema = Schema.Struct({
  add_text: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  include: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'AnnotationOptions' })

export type AnnotationOptions = Schema.Schema.Type<typeof AnnotationOptionsSchema>

export const AuthModelSchema = Schema.Struct({
  password: Schema.String.annotate({ description: 'the user password' }),
  username: Schema.String.annotate({ description: 'the user username' }),
}).annotate({ identifier: 'AuthModel' })

export type AuthModel = Schema.Schema.Type<typeof AuthModelSchema>

export const ChangePasswordModelPostSchema = Schema.Struct({
  new_password: Schema.optionalKey(
    Schema.String.annotate({ description: "the new user's password" }),
  ),
  old_password: Schema.optionalKey(
    Schema.String.annotate({ description: "the old user's password" }),
  ),
}).annotate({ identifier: 'ChangePasswordModelPost' })

export type ChangePasswordModelPost = Schema.Schema.Type<typeof ChangePasswordModelPostSchema>

export const SequenceColumnsAtomModelSchema = Schema.Struct({
  checked: Schema.optionalKey(Schema.Boolean),
  field: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SequenceColumnsAtomModel' })

export type SequenceColumnsAtomModel = Schema.Schema.Type<typeof SequenceColumnsAtomModelSchema>

export const ColumnsHeadersSchema = Schema.Struct({
  columns_headers: Schema.optionalKey(Schema.Array(SequenceColumnsAtomModelSchema)),
  inline_headers: Schema.optionalKey(Schema.Array(SequenceColumnsAtomModelSchema)),
}).annotate({ identifier: 'ColumnsHeaders' })

export type ColumnsHeaders = Schema.Schema.Type<typeof ColumnsHeadersSchema>

export const RoutingAtomSchema = Schema.Struct({
  and_conditions: Schema.optionalKey(Schema.Struct({})),
  target: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RoutingAtom' })

export type RoutingAtom = Schema.Schema.Type<typeof RoutingAtomSchema>

export const ConnectionModelPostSchema = Schema.Struct({
  event: Schema.Literals([
    'document_predict',
    'document_evaluate',
    'document_text',
    'document_split',
    'document_delete',
  ]).annotate({ jsonSchemaExamples: ['document_predict'] }),
  integration: Schema.String.check(
    Schema.isPattern(/[A-z0-9]/),
    Schema.makeFilter((input) => [...input].length === 24, {
      expected: 'a string of 24 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  routing: Schema.optionalKey(Schema.Array(RoutingAtomSchema)),
  scope: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-z0-9]/),
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  ),
  what: Schema.Literals(['original', 'reply_to', 'ready', 'submit']).annotate({
    jsonSchemaExamples: ['original'],
  }),
}).annotate({ identifier: 'ConnectionModelPost' })

export type ConnectionModelPost = Schema.Schema.Type<typeof ConnectionModelPostSchema>

export const ConnectionModelGetSchema = (() => {
  const M0 = ConnectionModelPostSchema
  const M1 = Schema.Struct({ id: Schema.String })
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
})().annotate({ identifier: 'ConnectionModelGet' })

export type ConnectionModelGet = Schema.Schema.Type<typeof ConnectionModelGetSchema>

export const CustomAtomSchema = Schema.Struct({}).annotate({ identifier: 'CustomAtom' })

export type CustomAtom = Schema.Schema.Type<typeof CustomAtomSchema>

export const ExcelAtomSchema = Schema.Struct({
  add_automation_blockers: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  add_confidence: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  add_text: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  enable_key_value: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  multiple_value_separator: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 1, {
        expected: 'a string of 1 character',
      }),
    ).annotate({ jsonSchemaExamples: [';'] }),
  ),
}).annotate({ identifier: 'ExcelAtom' })

export type ExcelAtom = Schema.Schema.Type<typeof ExcelAtomSchema>

export const FilterAtomSchema = Schema.Struct({
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  list: Schema.optionalKey(Schema.Array(Schema.String)),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  type: Schema.Literals(['project', 'inbox', 'document']).annotate({
    jsonSchemaExamples: ['project'],
  }),
}).annotate({ identifier: 'FilterAtom' })

export type FilterAtom = Schema.Schema.Type<typeof FilterAtomSchema>

export const CustomOutputPostSchema = Schema.Struct({
  custom: Schema.optionalKey(CustomAtomSchema),
  excel: Schema.optionalKey(ExcelAtomSchema),
  filter: Schema.optionalKey(FilterAtomSchema),
}).annotate({ identifier: 'CustomOutputPost' })

export type CustomOutputPost = Schema.Schema.Type<typeof CustomOutputPostSchema>

export const DashboardSettingsModelGetSchema = Schema.Struct({
  autolearning: Schema.optionalKey(Schema.Boolean),
  dashboard_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  default_date_range: Schema.optionalKey(Schema.Struct({})),
  default_inbox_size: Schema.optionalKey(Schema.Struct({})),
  default_inbox_sorting: Schema.optionalKey(Schema.Struct({})),
  flexible_filters: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  navigation_menu: Schema.optionalKey(Schema.Struct({})),
  process_unreadable: Schema.optionalKey(Schema.Boolean),
  sequence_columns_of_inbox: Schema.optionalKey(ColumnsHeadersSchema),
  show_digital_annotations: Schema.optionalKey(Schema.Boolean),
  show_filters: Schema.optionalKey(Schema.Struct({})),
  show_inbox_actions: Schema.optionalKey(Schema.Struct({})),
  studio_format_options: Schema.optionalKey(Schema.Struct({})),
  upload_options: Schema.optionalKey(Schema.Struct({})),
  welcome_counters: Schema.optionalKey(Schema.Boolean),
  welcome_counters_options: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'DashboardSettingsModelGet' })

export type DashboardSettingsModelGet = Schema.Schema.Type<typeof DashboardSettingsModelGetSchema>

export const DashboardSettingsModelPatchSchema = Schema.Struct({
  scope: Schema.optionalKey(Schema.String),
  settings: Schema.optionalKey(DashboardSettingsModelGetSchema),
}).annotate({ identifier: 'DashboardSettingsModelPatch' })

export type DashboardSettingsModelPatch = Schema.Schema.Type<
  typeof DashboardSettingsModelPatchSchema
>

export const DataRetentionAtomModelSchema = Schema.Struct({
  age: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
    .annotate({ jsonSchemaExamples: [30] }),
  how: Schema.Literals(['FULL', 'SOURCE_FILES'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('FULL')))
    .annotate({ jsonSchemaExamples: ['FULL'] }),
  what: Schema.Literals(['ALL', 'DONE'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('ALL')))
    .annotate({ jsonSchemaExamples: ['ALL'] }),
}).annotate({ identifier: 'DataRetentionAtomModel' })

export type DataRetentionAtomModel = Schema.Schema.Type<typeof DataRetentionAtomModelSchema>

export const ScopeModelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  level: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ScopeModel' })

export type ScopeModel = Schema.Schema.Type<typeof ScopeModelSchema>

export const DataRetentionModelSchema = Schema.Struct({
  scope: Schema.optionalKey(ScopeModelSchema),
  settings: Schema.optionalKey(Schema.Array(DataRetentionAtomModelSchema)),
}).annotate({ identifier: 'DataRetentionModel' })

export type DataRetentionModel = Schema.Schema.Type<typeof DataRetentionModelSchema>

export const DataRetentionModelPatchSchema = Schema.Struct({
  settings: Schema.optionalKey(Schema.Array(DataRetentionAtomModelSchema)),
}).annotate({ identifier: 'DataRetentionModelPatch' })

export type DataRetentionModelPatch = Schema.Schema.Type<typeof DataRetentionModelPatchSchema>

export const DocumentIdsSchema = Schema.Struct({
  document_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] })),
  ),
}).annotate({ identifier: 'DocumentIds' })

export type DocumentIds = Schema.Schema.Type<typeof DocumentIdsSchema>

export const StateModelGetSchema = Schema.Struct({
  by: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-z0-9]/),
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  ),
  since: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  value: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'StateModelGet' })

export type StateModelGet = Schema.Schema.Type<typeof StateModelGetSchema>

export const FileModelGetSchema = Schema.Struct({
  embedded_attachment: Schema.optionalKey(Schema.Boolean),
  filehash: Schema.optionalKey(Schema.String),
  filename: Schema.optionalKey(Schema.String),
  leaf: Schema.optionalKey(Schema.Boolean),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  page_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'FileModelGet' })

export type FileModelGet = Schema.Schema.Type<typeof FileModelGetSchema>

export const StatusDataModelSchema = Schema.Struct({
  archived: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(Schema.Boolean),
  escalate: Schema.optionalKey(Schema.Boolean),
  feedback: Schema.optionalKey(Schema.Boolean),
  lock: Schema.optionalKey(Schema.Boolean),
  ready_accepted: Schema.optionalKey(Schema.Boolean),
  ready_attempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reject: Schema.optionalKey(Schema.Boolean),
  reject_accepted: Schema.optionalKey(Schema.Boolean),
  reject_attempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sampling: Schema.optionalKey(Schema.Boolean),
  submit_accepted: Schema.optionalKey(Schema.Boolean),
  submit_attempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  success: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'StatusDataModel' })

export type StatusDataModel = Schema.Schema.Type<typeof StatusDataModelSchema>

export const TimingsModelGetSchema = Schema.Struct({
  done_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  feedback_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  processing_period: Schema.optionalKey(Schema.Number),
  receive_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  submit_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'TimingsModelGet' })

export type TimingsModelGet = Schema.Schema.Type<typeof TimingsModelGetSchema>

export const DocumentModelGetSchema = Schema.Struct({
  escalate: Schema.optionalKey(StateModelGetSchema),
  feedback: Schema.optionalKey(Schema.Struct({})),
  files: Schema.optionalKey(Schema.Array(FileModelGetSchema)),
  flag_for_review: Schema.optionalKey(Schema.Boolean),
  id: Schema.String,
  inbox: Schema.String.check(
    Schema.isPattern(/[A-z0-9]/),
    Schema.makeFilter((input) => [...input].length === 24, {
      expected: 'a string of 24 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  last_version: Schema.optionalKey(Schema.String),
  lock: Schema.optionalKey(StateModelGetSchema),
  meta_information: Schema.optionalKey(Schema.Struct({})),
  opened_by: Schema.optionalKey(Schema.Array(StateModelGetSchema)),
  original_filename: Schema.String,
  page_count: Schema.Number.check(Schema.isInt()),
  prediction: Schema.optionalKey(Schema.Struct({})),
  reject: Schema.optionalKey(StateModelGetSchema),
  status_data: Schema.optionalKey(StatusDataModelSchema),
  submitted: Schema.optionalKey(StateModelGetSchema),
  timings: Schema.optionalKey(TimingsModelGetSchema),
  usage_data: Schema.optionalKey(Schema.Struct({})),
  versions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
}).annotate({ identifier: 'DocumentModelGet' })

export type DocumentModelGet = Schema.Schema.Type<typeof DocumentModelGetSchema>

export const DocumentModelPaginatedSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page number' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  results: Schema.optionalKey(Schema.Array(DocumentModelGetSchema)),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of results' }),
  ),
}).annotate({ identifier: 'DocumentModelPaginated' })

export type DocumentModelPaginated = Schema.Schema.Type<typeof DocumentModelPaginatedSchema>

export const DocumentTypeModelSchema = Schema.Struct({
  display_name: Schema.optionalKey(Schema.String),
  field_name: Schema.String,
}).annotate({ identifier: 'DocumentTypeModel' })

export type DocumentTypeModel = Schema.Schema.Type<typeof DocumentTypeModelSchema>

export const DocumentTypeModelGetSchema = Schema.Struct({
  document_types: Schema.optionalKey(Schema.Array(DocumentTypeModelSchema)),
}).annotate({ identifier: 'DocumentTypeModelGet' })

export type DocumentTypeModelGet = Schema.Schema.Type<typeof DocumentTypeModelGetSchema>

export const EnrichmentModelPostSchema = Schema.Struct({}).annotate({
  identifier: 'EnrichmentModelPost',
})

export type EnrichmentModelPost = Schema.Schema.Type<typeof EnrichmentModelPostSchema>

export const EvaluationAtomSchema = Schema.Struct({
  gold: Schema.String,
  text: Schema.String,
  textual_coord: Schema.Array(Schema.Number.check(Schema.isInt())).check(
    Schema.isBetweenLength(6, 6),
  ),
  visual_coord: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isBetweenLength(6, 6)),
  ),
}).annotate({ identifier: 'EvaluationAtom' })

export type EvaluationAtom = Schema.Schema.Type<typeof EvaluationAtomSchema>

export const EvaluationsOptionsSchema = Schema.Struct({
  additional_column: Schema.optionalKey(Schema.String),
  include: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'EvaluationsOptions' })

export type EvaluationsOptions = Schema.Schema.Type<typeof EvaluationsOptionsSchema>

export const ExtraModelSchema = Schema.Struct({
  entity_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'your entity id',
      jsonSchemaExamples: ['spn:d6b4feb1-a0bb-408a-b813-6e4eba3e5fef'],
    }),
  ),
  specification_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Federation metadata document',
      jsonSchemaExamples: [
        'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/federationmetadata/2007-06/federationmetadata.xml',
      ],
    }),
  ),
}).annotate({ identifier: 'ExtraModel' })

export type ExtraModel = Schema.Schema.Type<typeof ExtraModelSchema>

export const SpanDictModelSchema = Schema.Struct({
  '*': Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'SpanDictModel' })

export type SpanDictModel = Schema.Schema.Type<typeof SpanDictModelSchema>

export const FieldSettingsModelSchema = Schema.Struct({
  default_value: Schema.optionalKey(Schema.String),
  expected_pattern: Schema.optionalKey(Schema.String),
  nested_field_patterns: Schema.optionalKey(SpanDictModelSchema),
  override_default_patterns: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'FieldSettingsModel' })

export type FieldSettingsModel = Schema.Schema.Type<typeof FieldSettingsModelSchema>

export const FieldSettingsDictModelSchema = Schema.Struct({
  '*': Schema.optionalKey(Schema.Record(Schema.String, FieldSettingsModelSchema)),
}).annotate({ identifier: 'FieldSettingsDictModel' })

export type FieldSettingsDictModel = Schema.Schema.Type<typeof FieldSettingsDictModelSchema>

export const FieldsInMetadataSchema = Schema.Struct({
  annotations: Schema.optionalKey(Schema.Array(Schema.String)),
  lines: Schema.optionalKey(Schema.Array(Schema.String)),
  meta_information: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'FieldsInMetadata' })

export type FieldsInMetadata = Schema.Schema.Type<typeof FieldsInMetadataSchema>

export const OptionModelSchema = Schema.Struct({
  active: Schema.Boolean,
  display_name: Schema.optionalKey(Schema.String),
  name: Schema.String,
}).annotate({ identifier: 'OptionModel' })

export type OptionModel = Schema.Schema.Type<typeof OptionModelSchema>

export const LabelModelSchema = Schema.Struct({
  category: Schema.Literals(['annotation', 'tag', 'separator', 'computed'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('annotation')))
    .annotate({ jsonSchemaExamples: ['annotation'] }),
  count_in_evaluation: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'A flag that determines whether to count this field for evaluation' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of this field' }),
  ),
  display_name: Schema.optionalKey(Schema.String),
  field_name: Schema.String,
  formula: Schema.optionalKey(
    Schema.String.annotate({ description: 'An excel-like formula for conditional logic' }),
  ),
  initialized: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  is_library: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  mandatory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  mandatory_if: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A value to decide if mandatory based on other field',
    }),
  ),
  multiple: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  options: Schema.optionalKey(Schema.Array(OptionModelSchema)),
  scope: Schema.Literals(['document', 'page', 'section'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('section')))
    .annotate({ jsonSchemaExamples: ['section'] }),
  type: Schema.Literals([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed('string')))
    .annotate({ jsonSchemaExamples: ['string'] }),
  visible: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  visible_if: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'A value to decide if shown in UI' }),
  ),
}).annotate({ identifier: 'LabelModel' })

export type LabelModel = Schema.Schema.Type<typeof LabelModelSchema>

export const SectionModelSchema = Schema.Struct({
  name: Schema.String,
  page: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'SectionModel' })

export type SectionModel = Schema.Schema.Type<typeof SectionModelSchema>

export const TableModelSchema = Schema.Struct({
  collapsed: Schema.optionalKey(Schema.Boolean),
  columns: Schema.optionalKey(Schema.Array(LabelModelSchema)),
  contains_line_items: Schema.optionalKey(Schema.Boolean),
  initialized: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(Schema.String),
  scope: Schema.Literals(['document', 'page', 'section'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('section')))
    .annotate({ jsonSchemaExamples: ['section'] }),
}).annotate({ identifier: 'TableModel' })

export type TableModel = Schema.Schema.Type<typeof TableModelSchema>

export const FormatModelGetSchema = Schema.Struct({
  document_types: Schema.optionalKey(Schema.Array(DocumentTypeModelSchema)),
  id: Schema.String,
  labels: Schema.optionalKey(Schema.Array(LabelModelSchema)),
  name: Schema.optionalKey(Schema.String),
  separators: Schema.Array(SectionModelSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  table_types: Schema.optionalKey(Schema.Array(TableModelSchema)),
}).annotate({ identifier: 'FormatModelGet' })

export type FormatModelGet = Schema.Schema.Type<typeof FormatModelGetSchema>

export const FormatModelPatchSchema = Schema.Struct({
  display_name: Schema.optionalKey(Schema.String),
  document_types: Schema.optionalKey(Schema.Array(DocumentTypeModelSchema)),
  labels: Schema.optionalKey(Schema.Array(LabelModelSchema)),
  name: Schema.optionalKey(Schema.String),
  separators: Schema.Array(SectionModelSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  table_types: Schema.optionalKey(Schema.Array(TableModelSchema)),
}).annotate({ identifier: 'FormatModelPatch' })

export type FormatModelPatch = Schema.Schema.Type<typeof FormatModelPatchSchema>

export const FormatModelPostSchema = Schema.Struct({
  display_name: Schema.optionalKey(Schema.String),
  document_types: Schema.optionalKey(Schema.Array(DocumentTypeModelSchema)),
  labels: Schema.Array(LabelModelSchema),
  name: Schema.String,
  separators: Schema.Array(SectionModelSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  table_types: Schema.optionalKey(Schema.Array(TableModelSchema)),
}).annotate({ identifier: 'FormatModelPost' })

export type FormatModelPost = Schema.Schema.Type<typeof FormatModelPostSchema>

export const InboxModelPostSchema = Schema.Struct({
  name: Schema.String,
  project: Schema.String.check(
    Schema.isPattern(/[A-z0-9]/),
    Schema.makeFilter((input) => [...input].length === 24, {
      expected: 'a string of 24 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
}).annotate({ identifier: 'InboxModelPost' })

export type InboxModelPost = Schema.Schema.Type<typeof InboxModelPostSchema>

export const InboxModelGetSchema = (() => {
  const M0 = InboxModelPostSchema
  const M1 = Schema.Struct({ id: Schema.String })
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
})().annotate({ identifier: 'InboxModelGet' })

export type InboxModelGet = Schema.Schema.Type<typeof InboxModelGetSchema>

export const InboxModelPatchSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  project: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-z0-9]/),
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  ),
}).annotate({ identifier: 'InboxModelPatch' })

export type InboxModelPatch = Schema.Schema.Type<typeof InboxModelPatchSchema>

export const IntegrationModelGetSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'webhook',
      'dropbox',
      'office365',
      'email',
      'imap',
      'sftp',
      'smtp',
      'service_bus',
    ]).annotate({ jsonSchemaExamples: ['webhook'] }),
  ),
}).annotate({ identifier: 'IntegrationModelGet' })

export type IntegrationModelGet = Schema.Schema.Type<typeof IntegrationModelGetSchema>

export const KeyValyePairSettingsModelSchema = Schema.Struct({
  classification_cutoff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rule_config: Schema.optionalKey(Schema.Struct({})),
  splitting_cutoff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uer_pre_config: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'KeyValyePairSettingsModel' })

export type KeyValyePairSettingsModel = Schema.Schema.Type<typeof KeyValyePairSettingsModelSchema>

export const MetadataOptionsSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(Schema.String)),
  fields: Schema.optionalKey(FieldsInMetadataSchema),
  include: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  rename: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'MetadataOptions' })

export type MetadataOptions = Schema.Schema.Type<typeof MetadataOptionsSchema>

export const PermissionsModelSchema = Schema.Struct({
  create_dropbox_user: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  create_inbox: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  create_webhook: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  de_escalate_document: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  delete_tenant: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  delete_webhook: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_backend_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_beats: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_dashboard_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_data_retention_settings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  edit_flow_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_format_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_integration_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_integrations: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_predictor_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_reports: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_retention_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_review_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_roles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_sampling_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_security_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_templates: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_thresholds_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_translations: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  edit_users: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  escalate_document: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  never_twice: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  pick_next_escalated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  read_beats: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  read_data_retention_settings: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  read_feedback: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  read_integrations: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  read_release_notes: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  read_reports: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  read_thresholds_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  read_webhook: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  reject_document: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  release_lock: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  review: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  submit: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  update_webhook: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  upload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  versions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  view_api_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  view_list: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  view_projects: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  view_statistics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  view_templates: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  write_feedback: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  write_release_notes: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'PermissionsModel' })

export type PermissionsModel = Schema.Schema.Type<typeof PermissionsModelSchema>

export const TableExtractionSettingsModelSchema = Schema.Struct({
  field_settings: Schema.optionalKey(FieldSettingsDictModelSchema),
}).annotate({ identifier: 'TableExtractionSettingsModel' })

export type TableExtractionSettingsModel = Schema.Schema.Type<
  typeof TableExtractionSettingsModelSchema
>

export const PredictorSettingModelSchema = Schema.Struct({
  blacklist: Schema.optionalKey(Schema.Struct({})),
  expected_values: Schema.optionalKey(Schema.Struct({})),
  fallback: Schema.optionalKey(Schema.Struct({})),
  key_value_pairs: Schema.optionalKey(KeyValyePairSettingsModelSchema),
  table_extraction_settings: Schema.optionalKey(TableExtractionSettingsModelSchema),
  whitelist: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'PredictorSettingModel' })

export type PredictorSettingModel = Schema.Schema.Type<typeof PredictorSettingModelSchema>

export const PredictorModelGetSchema = (() => {
  const M0 = PredictorSettingModelSchema
  const M1 = Schema.Struct({ scope: Schema.String })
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
})().annotate({ identifier: 'PredictorModelGet' })

export type PredictorModelGet = Schema.Schema.Type<typeof PredictorModelGetSchema>

export const ProjectModelPatchSchema = Schema.Struct({
  default_document_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'This format is chosen as fallback' }),
  ),
  default_format: Schema.optionalKey(
    Schema.String.annotate({ description: 'This format is chosen as fallback' }),
  ),
  formats: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'format IDs' })).check(
      Schema.isMinLength(1),
    ),
  ),
  name: Schema.optionalKey(Schema.String),
  split_into_sections: Schema.optionalKey(Schema.Boolean),
  sub_page_splitting: Schema.optionalKey(Schema.Boolean),
  timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
}).annotate({ identifier: 'ProjectModelPatch' })

export type ProjectModelPatch = Schema.Schema.Type<typeof ProjectModelPatchSchema>

export const ProjectModelPostSchema = Schema.Struct({
  default_document_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'This format is chosen as fallback' }),
  ),
  default_format: Schema.optionalKey(
    Schema.String.annotate({ description: 'This format is chosen as fallback' }),
  ),
  formats: Schema.Array(Schema.String.annotate({ description: 'format IDs' })).check(
    Schema.isMinLength(1),
  ),
  name: Schema.String,
  split_into_sections: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  sub_page_splitting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
}).annotate({ identifier: 'ProjectModelPost' })

export type ProjectModelPost = Schema.Schema.Type<typeof ProjectModelPostSchema>

export const SimpleIncludeSchema = Schema.Struct({
  include: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'SimpleInclude' })

export type SimpleInclude = Schema.Schema.Type<typeof SimpleIncludeSchema>

export const ReportModelPostSchema = Schema.Struct({
  annotations: Schema.optionalKey(AnnotationOptionsSchema),
  automation_blockers: Schema.optionalKey(SimpleIncludeSchema),
  automation_score: Schema.optionalKey(SimpleIncludeSchema),
  automation_what_if: Schema.optionalKey(SimpleIncludeSchema),
  cover: Schema.optionalKey(SimpleIncludeSchema),
  documents: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/[A-z0-9]/),
        Schema.makeFilter((input) => [...input].length === 24, {
          expected: 'a string of 24 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
    ),
  ),
  elapse_time: Schema.optionalKey(SimpleIncludeSchema),
  evaluations: Schema.optionalKey(EvaluationsOptionsSchema),
  field_automation: Schema.optionalKey(SimpleIncludeSchema),
  inboxes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/[A-z0-9]/),
        Schema.makeFilter((input) => [...input].length === 24, {
          expected: 'a string of 24 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
    ),
  ),
  lines: Schema.optionalKey(SimpleIncludeSchema),
  metadata: Schema.optionalKey(MetadataOptionsSchema),
  name: Schema.optionalKey(Schema.String),
  page_classification: Schema.optionalKey(SimpleIncludeSchema),
  projects: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/[A-z0-9]/),
        Schema.makeFilter((input) => [...input].length === 24, {
          expected: 'a string of 24 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
    ),
  ),
  sections: Schema.optionalKey(SimpleIncludeSchema),
  separator: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('|'))),
  sources: Schema.Array(
    Schema.Literals(['human', 'machine']).annotate({ jsonSchemaExamples: ['human'] }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(['human', 'machine']))),
  text: Schema.optionalKey(SimpleIncludeSchema),
  version_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ReportModelPost' })

export type ReportModelPost = Schema.Schema.Type<typeof ReportModelPostSchema>

export const ReportModelFullGenerateSchema = (() => {
  const M0 = ReportModelPostSchema
  const M1 = Schema.Struct({
    delivery_method: Schema.Literals(['email', 'download'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('download')))
      .annotate({ jsonSchemaExamples: ['email'] }),
    email: Schema.optionalKey(Schema.String),
    end_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  })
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
})().annotate({ identifier: 'ReportModelFullGenerate' })

export type ReportModelFullGenerate = Schema.Schema.Type<typeof ReportModelFullGenerateSchema>

export const ReportModelGetSchema = (() => {
  const M0 = ReportModelPostSchema
  const M1 = Schema.Struct({ id: Schema.String })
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
})().annotate({ identifier: 'ReportModelGet' })

export type ReportModelGet = Schema.Schema.Type<typeof ReportModelGetSchema>

export const ResetPasswordModelPostSchema = Schema.Struct({
  new_password: Schema.optionalKey(
    Schema.String.annotate({ description: "the new user's password" }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'the token to reset the password' }),
  ),
  user_name: Schema.optionalKey(Schema.String.annotate({ description: 'the username' })),
}).annotate({ identifier: 'ResetPasswordModelPost' })

export type ResetPasswordModelPost = Schema.Schema.Type<typeof ResetPasswordModelPostSchema>

export const ReviewSettingsModelGetSchema = Schema.Struct({
  default_zoom: Schema.optionalKey(Schema.Struct({})),
  first_toolbar: Schema.optionalKey(Schema.Struct({})),
  lock_expiry: Schema.optionalKey(Schema.Struct({})),
  review_options: Schema.optionalKey(Schema.Struct({})),
  second_toolbar: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'ReviewSettingsModelGet' })

export type ReviewSettingsModelGet = Schema.Schema.Type<typeof ReviewSettingsModelGetSchema>

export const ReviewSettingsModelPatchSchema = Schema.Struct({
  scope: Schema.optionalKey(Schema.String),
  settings: Schema.optionalKey(ReviewSettingsModelGetSchema),
}).annotate({ identifier: 'ReviewSettingsModelPatch' })

export type ReviewSettingsModelPatch = Schema.Schema.Type<typeof ReviewSettingsModelPatchSchema>

export const RoleModelPostSchema = Schema.Struct({
  name: Schema.String,
  permissions: PermissionsModelSchema,
}).annotate({ identifier: 'RoleModelPost' })

export type RoleModelPost = Schema.Schema.Type<typeof RoleModelPostSchema>

export const RoleModelGetSchema = (() => {
  const M0 = RoleModelPostSchema
  const M1 = Schema.Struct({ id: Schema.String })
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
})().annotate({ identifier: 'RoleModelGet' })

export type RoleModelGet = Schema.Schema.Type<typeof RoleModelGetSchema>

export const RoleModelPatchSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  permissions: Schema.optionalKey(PermissionsModelSchema),
}).annotate({ identifier: 'RoleModelPatch' })

export type RoleModelPatch = Schema.Schema.Type<typeof RoleModelPatchSchema>

export const RuleConfigModelSchema = Schema.Struct({
  rule_config: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'RuleConfigModel' })

export type RuleConfigModel = Schema.Schema.Type<typeof RuleConfigModelSchema>

export const RuleConfigModelGetSchema = (() => {
  const M0 = RuleConfigModelSchema
  const M1 = Schema.Struct({ scope: Schema.String })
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
})().annotate({ identifier: 'RuleConfigModelGet' })

export type RuleConfigModelGet = Schema.Schema.Type<typeof RuleConfigModelGetSchema>

export const SamplingModelPatchSchema = Schema.Struct({
  auto_reject_FFR: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  auto_submit_FFR: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  second_pass_FFR: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  second_pass_STP: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SamplingModelPatch' })

export type SamplingModelPatch = Schema.Schema.Type<typeof SamplingModelPatchSchema>

export const SamplingModelGetSchema = (() => {
  const M0 = SamplingModelPatchSchema
  const M1 = Schema.Struct({ scope: Schema.String })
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
})().annotate({ identifier: 'SamplingModelGet' })

export type SamplingModelGet = Schema.Schema.Type<typeof SamplingModelGetSchema>

export const SectionAtomSchema = Schema.Struct({
  confidence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  document_type: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-z0-9]/),
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  ),
  page: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'SectionAtom' })

export type SectionAtom = Schema.Schema.Type<typeof SectionAtomSchema>

export const ThresholdModelSchema = Schema.Struct({
  annotations: Schema.optionalKey(Schema.Struct({})),
  lines: Schema.optionalKey(Schema.Struct({})),
  sections: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'ThresholdModel' })

export type ThresholdModel = Schema.Schema.Type<typeof ThresholdModelSchema>

export const SettingThresholdModelPatchSchema = Schema.Struct({
  thresholds: Schema.optionalKey(ThresholdModelSchema),
}).annotate({ identifier: 'SettingThresholdModelPatch' })

export type SettingThresholdModelPatch = Schema.Schema.Type<typeof SettingThresholdModelPatchSchema>

export const SettingThresholdModelGetSchema = (() => {
  const M0 = SettingThresholdModelPatchSchema
  const M1 = Schema.Struct({
    scope: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  })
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
})().annotate({ identifier: 'SettingThresholdModelGet' })

export type SettingThresholdModelGet = Schema.Schema.Type<typeof SettingThresholdModelGetSchema>

export const SsoConfigModelSchema = Schema.Struct({
  extra: Schema.optionalKey(ExtraModelSchema),
  provider: Schema.String.annotate({
    description:
      'usually your company name, only used for visualisation: log in as <provider> employee',
  }),
  type: Schema.Literal('saml')
    .pipe(Schema.withDecodingDefault(Effect.succeed('saml')))
    .annotate({
      description: 'Type of SSO integration, for now only SAML is supported',
      jsonSchemaExamples: ['saml'],
    }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SAML-P sign-on endpoint',
      jsonSchemaExamples: [
        'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2',
      ],
    }),
  ),
}).annotate({ identifier: 'SsoConfigModel' })

export type SsoConfigModel = Schema.Schema.Type<typeof SsoConfigModelSchema>

export const SsoConfigModelGetSchema = Schema.Struct({
  extra: Schema.optionalKey(ExtraModelSchema),
  id: Schema.String,
  provider: Schema.String.annotate({
    description:
      'usually your company name, only used for visualisation: log in as <provider> employee',
  }),
  type: Schema.Literal('saml')
    .pipe(Schema.withDecodingDefault(Effect.succeed('saml')))
    .annotate({
      description: 'Type of SSO integration, for now only SAML is supported',
      jsonSchemaExamples: ['saml'],
    }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SAML-P sign-on endpoint',
      jsonSchemaExamples: [
        'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2',
      ],
    }),
  ),
}).annotate({ identifier: 'SsoConfigModelGet' })

export type SsoConfigModelGet = Schema.Schema.Type<typeof SsoConfigModelGetSchema>

export const SsoModelSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'the access token (JWT for oauth or SAML response)' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['oauth', 'saml']).annotate({
      description: 'the type of SSO token',
      jsonSchemaExamples: ['oauth'],
    }),
  ),
}).annotate({ identifier: 'SsoModel' })

export type SsoModel = Schema.Schema.Type<typeof SsoModelSchema>

export const StatusDataPostSchema = Schema.Struct({
  escalate: Schema.optionalKey(StateModelGetSchema),
  last_version: Schema.optionalKey(Schema.String),
  lock: Schema.optionalKey(StateModelGetSchema),
  opened_by: Schema.optionalKey(StateModelGetSchema),
  reject: Schema.optionalKey(StateModelGetSchema),
  status_data: Schema.optionalKey(StatusDataModelSchema),
  submitted: Schema.optionalKey(StateModelGetSchema),
  timings: Schema.optionalKey(TimingsModelGetSchema),
}).annotate({ identifier: 'StatusDataPost' })

export type StatusDataPost = Schema.Schema.Type<typeof StatusDataPostSchema>

export const ColumnBoundSchema = Schema.Struct({
  field_name: Schema.optionalKey(Schema.String),
  x_bounds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isBetweenLength(2, 2)),
  ),
}).annotate({ identifier: 'column_bound' })

export type ColumnBound = Schema.Schema.Type<typeof ColumnBoundSchema>

export const TableAnnotationPostSchema = Schema.Struct({
  bottom_right: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isBetweenLength(3, 3)),
  ),
  columns: Schema.optionalKey(Schema.Array(ColumnBoundSchema)),
  first_row_y_bounds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isBetweenLength(2, 2)),
  ),
  header_bottom_y: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  top_left: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isBetweenLength(3, 3)),
  ),
}).annotate({ identifier: 'TableAnnotationPost' })

export type TableAnnotationPost = Schema.Schema.Type<typeof TableAnnotationPostSchema>

export const TagFieldModelGetSchema = Schema.Struct({
  tag_fields: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'TagFieldModelGet' })

export type TagFieldModelGet = Schema.Schema.Type<typeof TagFieldModelGetSchema>

export const TenantModelGetSchema = Schema.Struct({ id: Schema.String }).annotate({
  identifier: 'TenantModelGet',
})

export type TenantModelGet = Schema.Schema.Type<typeof TenantModelGetSchema>

export const TenantModelPatchSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  email: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TenantModelPatch' })

export type TenantModelPatch = Schema.Schema.Type<typeof TenantModelPatchSchema>

export const TokenModelBaseSchema = Schema.Struct({
  roles: Schema.optionalKey(
    Schema.Array(TokenRoleModelSchema).annotate({ description: 'the user roles' }),
  ),
  username: Schema.String.annotate({ description: 'the user username' }),
}).annotate({ identifier: 'TokenModelBase' })

export type TokenModelBase = Schema.Schema.Type<typeof TokenModelBaseSchema>

export const TokenReplyModelSchema = Schema.Struct({
  authentication_token: Schema.String,
}).annotate({ identifier: 'TokenReplyModel' })

export type TokenReplyModel = Schema.Schema.Type<typeof TokenReplyModelSchema>

export const UserRoleModelSchema = Schema.Struct({
  document_id: Schema.optionalKey(Schema.String.annotate({ description: 'limited to a document' })),
  inbox: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-z0-9]/),
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  ),
  role: Schema.String.check(
    Schema.isPattern(/[A-z0-9]/),
    Schema.makeFilter((input) => [...input].length === 24, {
      expected: 'a string of 24 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
}).annotate({ identifier: 'UserRoleModel' })

export type UserRoleModel = Schema.Schema.Type<typeof UserRoleModelSchema>

export const UserModelGetSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description: 'Inactive users have to reset their password first',
  }),
  confirmed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.String,
  roles: Schema.Array(UserRoleModelSchema).annotate({ description: 'the user roles' }),
  username: Schema.String.annotate({ description: 'the user username' }),
}).annotate({ identifier: 'UserModelGet' })

export type UserModelGet = Schema.Schema.Type<typeof UserModelGetSchema>

export const UserRoleModelPatchSchema = Schema.Struct({
  inbox: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-z0-9]/),
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  ),
  role: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-z0-9]/),
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
  ),
}).annotate({ identifier: 'UserRoleModelPatch' })

export type UserRoleModelPatch = Schema.Schema.Type<typeof UserRoleModelPatchSchema>

export const UserModelPatchSchema = Schema.Struct({
  roles: Schema.optionalKey(
    Schema.Array(UserRoleModelPatchSchema).annotate({ description: 'the user roles' }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'the user username' })),
}).annotate({ identifier: 'UserModelPatch' })

export type UserModelPatch = Schema.Schema.Type<typeof UserModelPatchSchema>

export const UserModelPostSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description: 'Inactive users have to reset their password first',
  }),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'the user password' })),
  roles: Schema.Array(UserRoleModelSchema).annotate({ description: 'the user roles' }),
  username: Schema.String.annotate({ description: 'the user username' }),
}).annotate({ identifier: 'UserModelPost' })

export type UserModelPost = Schema.Schema.Type<typeof UserModelPostSchema>

export const VersionCompareSchema = Schema.Struct({
  cmp_version_1: Schema.String,
  cmp_version_2: Schema.String,
  name: Schema.String,
}).annotate({ identifier: 'VersionCompare' })

export type VersionCompare = Schema.Schema.Type<typeof VersionCompareSchema>

export const AnnotationsSchema = Schema.Struct({
  string: Schema.optionalKey(Schema.Array(EvaluationAtomSchema)),
}).annotate({ identifier: 'annotations' })

export type Annotations = Schema.Schema.Type<typeof AnnotationsSchema>

export const CellsSchema = Schema.Struct({
  string: Schema.optionalKey(EvaluationAtomSchema),
}).annotate({ identifier: 'cells' })

export type Cells = Schema.Schema.Type<typeof CellsSchema>

export const LinesSchema = Schema.Struct({
  string: Schema.optionalKey(Schema.Array(CellsSchema)),
}).annotate({ identifier: 'lines' })

export type Lines = Schema.Schema.Type<typeof LinesSchema>

export const VersionPostSchema = Schema.Struct({
  annotations: Schema.optionalKey(AnnotationsSchema),
  cmp_version: Schema.optionalKey(Schema.String),
  evaluate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  lines: Schema.optionalKey(LinesSchema),
  name: Schema.optionalKey(Schema.String),
  sections: Schema.optionalKey(Schema.Array(SectionAtomSchema)),
}).annotate({ identifier: 'VersionPost' })

export type VersionPost = Schema.Schema.Type<typeof VersionPostSchema>

export const WorkflowModelSchema = Schema.Struct({
  graph: Schema.optionalKey(Schema.Struct({})),
  links: Schema.optionalKey(Schema.Struct({})),
  nodes: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'WorkflowModel' })

export type WorkflowModel = Schema.Schema.Type<typeof WorkflowModelSchema>

export const DictionarySchema = Schema.Struct({}).annotate({ identifier: 'dictionary' })

export type Dictionary = Schema.Schema.Type<typeof DictionarySchema>

export const BasicSecurityScheme = {
  description: 'username and password',
  scheme: 'basic',
  type: 'http',
}
export const TokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const APIKeyRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIKeyRequestSchema)) },
  },
  required: true,
}
export const ConnectionModelPostRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectionModelPostSchema)) },
  },
  required: true,
}
export const DocumentIdsRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentIdsSchema)) },
  },
  required: true,
}
export const IntegrationModelGetRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(IntegrationModelGetSchema)) },
  },
  required: true,
}
export const ReportModelPostRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReportModelPostSchema)) },
  },
  required: true,
}
export const TokenModelBaseRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenModelBaseSchema)) },
  },
  required: true,
}
export const DictionaryRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(DictionarySchema)) },
  },
  required: true,
}
export const PostStyleSheetResourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            file: Schema.instanceOf(File).annotate({ description: 'File to handle' }),
          }),
        ),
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
