import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const ActionSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of the permission "action"' })) },
  { ref: 'Action', description: 'An action Item.\n\n*New in version 2.1.0*\n' },
)

export type Action = Static<typeof ActionSchema>

export const CollectionInfoSchema = Type.Object(
  {
    total_entries: Type.Optional(
      Type.Integer({ description: 'Count of objects in the current result set.' }),
    ),
  },
  { ref: 'CollectionInfo', description: 'Metadata about collection.' },
)

export type CollectionInfo = Static<typeof CollectionInfoSchema>

export const ActionCollectionSchema = Type.Intersect(
  [Type.Object({ actions: Type.Optional(Type.Array(ActionSchema)) }), CollectionInfoSchema],
  { ref: 'ActionCollection', description: 'A collection of actions.\n\n*New in version 2.1.0*\n' },
)

export type ActionCollection = Static<typeof ActionCollectionSchema>

export const ResourceSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of the resource' })) },
  {
    ref: 'Resource',
    description: 'A resource on which permissions are granted.\n\n*New in version 2.1.0*\n',
  },
)

export type Resource = Static<typeof ResourceSchema>

export const ActionResourceSchema = Type.Object(
  { action: Type.Optional(ActionSchema), resource: Type.Optional(ResourceSchema) },
  { ref: 'ActionResource', description: 'The Action-Resource item.\n\n*New in version 2.1.0*\n' },
)

export type ActionResource = Static<typeof ActionResourceSchema>

export const DagStateSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('running'),
    Type.Literal('success'),
    Type.Literal('failed'),
  ],
  {
    ref: 'DagState',
    description:
      "DAG State.\n\n*Changed in version 2.1.3*&#58; 'queued' is added as a possible value.\n",
  },
)

export type DagState = Static<typeof DagStateSchema>

export const BasicDAGRunSchema = Type.Object(
  {
    dag_id: Type.Optional(Type.String({ readOnly: true })),
    data_interval_end: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    data_interval_start: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    end_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    logical_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
      }),
    ),
    run_id: Type.Optional(Type.String({ description: 'Run ID.\n' })),
    start_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(DagStateSchema),
  },
  { ref: 'BasicDAGRun' },
)

export type BasicDAGRun = Static<typeof BasicDAGRunSchema>

export const ClassReferenceSchema = Type.Object(
  {
    class_name: Type.Optional(Type.String({ readOnly: true })),
    module_path: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'ClassReference', description: 'Class reference' },
)

export type ClassReference = Static<typeof ClassReferenceSchema>

export const ClearDagRunSchema = Type.Object(
  {
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
        default: true,
      }),
    ),
  },
  { ref: 'ClearDagRun' },
)

export type ClearDagRun = Static<typeof ClearDagRunSchema>

export const ClearTaskInstancesSchema = Type.Object(
  {
    dag_run_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The DagRun ID for this task instance' }),
        Type.Null(),
      ]),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
        default: true,
      }),
    ),
    end_date: Type.Optional(Type.String({ description: 'The maximum execution date to clear.' })),
    include_downstream: Type.Optional(
      Type.Boolean({
        description: 'If set to true, downstream tasks are also affected.',
        default: false,
      }),
    ),
    include_future: Type.Optional(
      Type.Boolean({
        description: 'If set to True, also tasks from future DAG Runs are affected.',
        default: false,
      }),
    ),
    include_parentdag: Type.Optional(
      Type.Boolean({ description: 'Clear tasks in the parent dag of the subdag.' }),
    ),
    include_past: Type.Optional(
      Type.Boolean({
        description: 'If set to True, also tasks from past DAG Runs are affected.',
        default: false,
      }),
    ),
    include_subdags: Type.Optional(
      Type.Boolean({
        description:
          'Clear tasks in subdags and clear external tasks indicated by ExternalTaskMarker.',
      }),
    ),
    include_upstream: Type.Optional(
      Type.Boolean({
        description: 'If set to true, upstream tasks are also affected.',
        default: false,
      }),
    ),
    only_failed: Type.Optional(
      Type.Boolean({ description: 'Only clear failed tasks.', default: true }),
    ),
    only_running: Type.Optional(
      Type.Boolean({ description: 'Only clear running tasks.', default: false }),
    ),
    reset_dag_runs: Type.Optional(
      Type.Boolean({ description: 'Set state of DAG runs to RUNNING.' }),
    ),
    start_date: Type.Optional(Type.String({ description: 'The minimum execution date to clear.' })),
    task_ids: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        description: 'A list of task ids to clear.\n\n*New in version 2.1.0*\n',
      }),
    ),
  },
  { ref: 'ClearTaskInstances' },
)

export type ClearTaskInstances = Static<typeof ClearTaskInstancesSchema>

export const ColorSchema = Type.String({
  ref: 'Color',
  pattern: '^#[a-fA-F0-9]{3,6}$',
  description: 'Color in hexadecimal notation.',
})

export type Color = Static<typeof ColorSchema>

export const ConfigOptionSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ readOnly: true })),
    value: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'ConfigOption', description: 'The option of configuration.' },
)

export type ConfigOption = Static<typeof ConfigOptionSchema>

export const ConfigSectionSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ readOnly: true })),
    options: Type.Optional(Type.Array(ConfigOptionSchema)),
  },
  { ref: 'ConfigSection', description: 'The section of configuration.' },
)

export type ConfigSection = Static<typeof ConfigSectionSchema>

export const ConfigSchema = Type.Object(
  { sections: Type.Optional(Type.Array(ConfigSectionSchema)) },
  { ref: 'Config', description: 'The configuration.' },
)

export type Config = Static<typeof ConfigSchema>

export const ConnectionCollectionItemSchema = Type.Object(
  {
    conn_type: Type.Optional(Type.String({ description: 'The connection type.' })),
    connection_id: Type.Optional(Type.String({ description: 'The connection ID.' })),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'The description of the connection.' }), Type.Null()]),
    ),
    host: Type.Optional(
      Type.Union([Type.String({ description: 'Host of the connection.' }), Type.Null()]),
    ),
    login: Type.Optional(
      Type.Union([Type.String({ description: 'Login of the connection.' }), Type.Null()]),
    ),
    port: Type.Optional(
      Type.Union([Type.Integer({ description: 'Port of the connection.' }), Type.Null()]),
    ),
    schema: Type.Optional(
      Type.Union([Type.String({ description: 'Schema of the connection.' }), Type.Null()]),
    ),
  },
  {
    ref: 'ConnectionCollectionItem',
    description:
      'Connection collection item.\nThe password and extra fields are only available when retrieving a single object due to the sensitivity of this data.\n',
  },
)

export type ConnectionCollectionItem = Static<typeof ConnectionCollectionItemSchema>

export const ConnectionSchema = Type.Intersect(
  [
    ConnectionCollectionItemSchema,
    Type.Object({
      extra: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Other values that cannot be put into another field, e.g. RSA keys.',
          }),
          Type.Null(),
        ]),
      ),
      password: Type.Optional(
        Type.String({ description: 'Password of the connection.', writeOnly: true }),
      ),
    }),
  ],
  { ref: 'Connection', description: 'Full representation of the connection.' },
)

export type Connection = Static<typeof ConnectionSchema>

export const ConnectionCollectionSchema = Type.Intersect(
  [
    Type.Object({ connections: Type.Optional(Type.Array(ConnectionCollectionItemSchema)) }),
    CollectionInfoSchema,
  ],
  {
    ref: 'ConnectionCollection',
    description:
      "Collection of connections.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export type ConnectionCollection = Static<typeof ConnectionCollectionSchema>

export const ConnectionTestSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'The success or failure message of the request.' }),
    ),
    status: Type.Optional(Type.Boolean({ description: 'The status of the request.' })),
  },
  { ref: 'ConnectionTest', description: 'Connection test results.\n\n*New in version 2.2.0*\n' },
)

export type ConnectionTest = Static<typeof ConnectionTestSchema>

export const CronExpressionSchema = Type.Union([
  Type.Object(
    { __type: Type.String(), value: Type.String() },
    { ref: 'CronExpression', description: 'Cron expression' },
  ),
  Type.Null(),
])

export type CronExpression = Static<typeof CronExpressionSchema>

export const TimeDeltaSchema = Type.Object(
  {
    __type: Type.String(),
    days: Type.Integer(),
    microseconds: Type.Integer(),
    seconds: Type.Integer(),
  },
  { ref: 'TimeDelta', description: 'Time delta' },
)

export type TimeDelta = Static<typeof TimeDeltaSchema>

export const RelativeDeltaSchema = Type.Object(
  {
    __type: Type.String(),
    day: Type.Integer(),
    days: Type.Integer(),
    hour: Type.Integer(),
    hours: Type.Integer(),
    leapdays: Type.Integer(),
    microsecond: Type.Integer(),
    microseconds: Type.Integer(),
    minute: Type.Integer(),
    minutes: Type.Integer(),
    month: Type.Integer(),
    months: Type.Integer(),
    second: Type.Integer(),
    seconds: Type.Integer(),
    year: Type.Integer(),
    years: Type.Integer(),
  },
  { ref: 'RelativeDelta', description: 'Relative delta' },
)

export type RelativeDelta = Static<typeof RelativeDeltaSchema>

export const ScheduleIntervalSchema = Type.Union([
  Type.Union([TimeDeltaSchema, RelativeDeltaSchema, CronExpressionSchema], {
    ref: 'ScheduleInterval',
    description:
      "Schedule interval. Defines how often DAG runs, this object gets added to your latest task instance's\nexecution_date to figure out the next schedule.\n",
    readOnly: true,
  }),
  Type.Null(),
])

export type ScheduleInterval = Static<typeof ScheduleIntervalSchema>

export const TagSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'Tag', description: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const DAGSchema = Type.Object(
  {
    dag_id: Type.Optional(Type.String({ description: 'The ID of the DAG.', readOnly: true })),
    default_view: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    file_token: Type.Optional(
      Type.String({
        description:
          'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
        readOnly: true,
      }),
    ),
    fileloc: Type.Optional(
      Type.String({ description: 'The absolute path to the file.', readOnly: true }),
    ),
    has_import_errors: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the DAG has import errors\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    has_task_concurrency_limits: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    is_active: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    is_paused: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Whether the DAG is paused.' }), Type.Null()]),
    ),
    is_subdag: Type.Optional(
      Type.Boolean({ description: 'Whether the DAG is SubDAG.', readOnly: true }),
    ),
    last_expired: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    last_parsed_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The last time the DAG was parsed.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    last_pickled: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The last time the DAG was pickled.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    max_active_runs: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    max_active_tasks: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    next_dagrun: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The logical date of the next dag run.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    next_dagrun_create_after: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    next_dagrun_data_interval_end: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    next_dagrun_data_interval_start: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    owners: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
    pickle_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    root_dag_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    schedule_interval: Type.Optional(ScheduleIntervalSchema),
    scheduler_lock: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(TagSchema, { description: 'List of tags.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    timetable_description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DAG', description: 'DAG' },
)

export type DAG = Static<typeof DAGSchema>

export const DAGCollectionSchema = Type.Intersect(
  [Type.Object({ dags: Type.Optional(Type.Array(DAGSchema)) }), CollectionInfoSchema],
  {
    ref: 'DAGCollection',
    description:
      "Collection of DAGs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export type DAGCollection = Static<typeof DAGCollectionSchema>

export const TimezoneSchema = Type.String({ ref: 'Timezone' })

export type Timezone = Static<typeof TimezoneSchema>

export const DAGDetailSchema = Type.Intersect(
  [
    DAGSchema,
    Type.Object({
      catchup: Type.Optional(Type.Boolean({ readOnly: true })),
      concurrency: Type.Optional(Type.Number({ readOnly: true })),
      dag_run_timeout: Type.Optional(Type.Union([TimeDeltaSchema, Type.Null()])),
      default_view: Type.Optional(Type.String({ readOnly: true })),
      doc_md: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
      end_date: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: "The DAG's end date.\n\n*New in version 2.3.0*.\n",
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      is_paused_upon_creation: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: 'Whether the DAG is paused upon creation.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      last_parsed: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The last time the DAG was parsed.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      orientation: Type.Optional(Type.String({ readOnly: true })),
      params: Type.Optional(
        Type.Object(
          {},
          { description: 'User-specified DAG params.\n\n*New in version 2.0.1*\n', readOnly: true },
        ),
      ),
      render_template_as_native_obj: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'Whether to render templates as native Python objects.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      start_date: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              "The DAG's start date.\n\n*Changed in version 2.0.1*&#58; Field becomes nullable.\n",
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      template_search_path: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), {
            description: 'The template search path.\n\n*New in version 2.3.0*\n',
          }),
          Type.Null(),
        ]),
      ),
      timezone: Type.Optional(TimezoneSchema),
    }),
  ],
  {
    ref: 'DAGDetail',
    description:
      'DAG details.\n\nFor details see:\n[airflow.models.DAG](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.DAG)\n',
  },
)

export type DAGDetail = Static<typeof DAGDetailSchema>

export const DAGRunSchema = Type.Object(
  {
    conf: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'JSON object describing additional configuration parameters.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n',
        },
      ),
    ),
    dag_id: Type.Optional(Type.String({ readOnly: true })),
    dag_run_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Run ID.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nIf not provided, a value will be generated based on execution_date.\n\nIf the specified dag_run_id is in use, the creation request fails with an ALREADY_EXISTS error.\n\nThis together with DAG_ID are a unique key.\n',
        }),
        Type.Null(),
      ]),
    ),
    data_interval_end: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    data_interval_start: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    end_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    execution_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The execution date. This is the same as logical_date, kept for backwards compatibility.\nIf both this field and logical_date are provided but with different values, the request\nwill fail with an BAD_REQUEST error.\n\n*Changed in version 2.2.0*&#58; Field becomes nullable.\n\n*Deprecated since version 2.2.0*&#58; Use 'logical_date' instead.\n",
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    external_trigger: Type.Optional(Type.Boolean({ readOnly: true, default: true })),
    last_scheduling_decision: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    logical_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
        }),
        Type.Null(),
      ]),
    ),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Contains manually entered notes by the user about the DagRun.\n\n*New in version 2.5.0*\n',
        }),
        Type.Null(),
      ]),
    ),
    run_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('backfill'),
          Type.Literal('manual'),
          Type.Literal('scheduled'),
          Type.Literal('dataset_triggered'),
        ],
        { readOnly: true },
      ),
    ),
    start_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(DagStateSchema),
  },
  { ref: 'DAGRun' },
)

export type DAGRun = Static<typeof DAGRunSchema>

export const DAGRunCollectionSchema = Type.Intersect(
  [Type.Object({ dag_runs: Type.Optional(Type.Array(DAGRunSchema)) }), CollectionInfoSchema],
  {
    ref: 'DAGRunCollection',
    description:
      "Collection of DAG runs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export type DAGRunCollection = Static<typeof DAGRunCollectionSchema>

export const DagScheduleDatasetReferenceSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ description: 'The dataset reference creation time' })),
    dag_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The DAG ID that depends on the dataset.' }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(Type.String({ description: 'The dataset reference update time' })),
  },
  {
    ref: 'DagScheduleDatasetReference',
    description: 'A datasets reference to a downstream DAG.\n\n*New in version 2.4.0*\n',
  },
)

export type DagScheduleDatasetReference = Static<typeof DagScheduleDatasetReferenceSchema>

export const DagWarningSchema = Type.Object(
  {
    dag_id: Type.Optional(Type.String({ description: 'The dag_id.', readOnly: true })),
    message: Type.Optional(
      Type.String({ description: 'The message for the dag warning.', readOnly: true }),
    ),
    timestamp: Type.Optional(
      Type.String({ description: 'The time when this warning was logged.', readOnly: true }),
    ),
    warning_type: Type.Optional(
      Type.String({ description: 'The warning type for the dag warning.', readOnly: true }),
    ),
  },
  { ref: 'DagWarning' },
)

export type DagWarning = Static<typeof DagWarningSchema>

export const DagWarningCollectionSchema = Type.Intersect(
  [
    Type.Object({ import_errors: Type.Optional(Type.Array(DagWarningSchema)) }),
    CollectionInfoSchema,
  ],
  { ref: 'DagWarningCollection', description: 'Collection of DAG warnings.\n' },
)

export type DagWarningCollection = Static<typeof DagWarningCollectionSchema>

export const TaskOutletDatasetReferenceSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ description: 'The dataset creation time' })),
    dag_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The DAG ID that updates the dataset.' }),
        Type.Null(),
      ]),
    ),
    task_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The task ID that updates the dataset.' }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(Type.String({ description: 'The dataset update time' })),
  },
  {
    ref: 'TaskOutletDatasetReference',
    description: 'A datasets reference to an upstream task.\n\n*New in version 2.4.0*\n',
  },
)

export type TaskOutletDatasetReference = Static<typeof TaskOutletDatasetReferenceSchema>

export const DatasetSchema = Type.Object(
  {
    consuming_dags: Type.Optional(Type.Array(DagScheduleDatasetReferenceSchema)),
    created_at: Type.Optional(Type.String({ description: 'The dataset creation time' })),
    extra: Type.Optional(
      Type.Union([Type.Object({}, { description: 'The dataset extra' }), Type.Null()]),
    ),
    id: Type.Optional(Type.Integer({ description: 'The dataset id' })),
    producing_tasks: Type.Optional(Type.Array(TaskOutletDatasetReferenceSchema)),
    updated_at: Type.Optional(Type.String({ description: 'The dataset update time' })),
    uri: Type.Optional(Type.String({ description: 'The dataset uri' })),
  },
  { ref: 'Dataset', description: 'A dataset item.\n\n*New in version 2.4.0*\n' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DatasetCollectionSchema = Type.Intersect(
  [Type.Object({ datasets: Type.Optional(Type.Array(DatasetSchema)) }), CollectionInfoSchema],
  {
    ref: 'DatasetCollection',
    description: 'A collection of datasets.\n\n*New in version 2.4.0*\n',
  },
)

export type DatasetCollection = Static<typeof DatasetCollectionSchema>

export const DatasetEventSchema = Type.Object(
  {
    created_dagruns: Type.Optional(Type.Array(BasicDAGRunSchema)),
    dataset_id: Type.Optional(Type.Integer({ description: 'The dataset id' })),
    dataset_uri: Type.Optional(Type.String({ description: 'The URI of the dataset' })),
    extra: Type.Optional(
      Type.Union([Type.Object({}, { description: 'The dataset event extra' }), Type.Null()]),
    ),
    source_dag_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The DAG ID that updated the dataset.' }),
        Type.Null(),
      ]),
    ),
    source_map_index: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The task map index that updated the dataset.' }),
        Type.Null(),
      ]),
    ),
    source_run_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The DAG run ID that updated the dataset.' }),
        Type.Null(),
      ]),
    ),
    source_task_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The task ID that updated the dataset.' }),
        Type.Null(),
      ]),
    ),
    timestamp: Type.Optional(Type.String({ description: 'The dataset event creation time' })),
  },
  { ref: 'DatasetEvent', description: 'A dataset event.\n\n*New in version 2.4.0*\n' },
)

export type DatasetEvent = Static<typeof DatasetEventSchema>

export const DatasetEventCollectionSchema = Type.Intersect(
  [
    Type.Object({ dataset_events: Type.Optional(Type.Array(DatasetEventSchema)) }),
    CollectionInfoSchema,
  ],
  {
    ref: 'DatasetEventCollection',
    description: 'A collection of dataset events.\n\n*New in version 2.4.0*\n',
  },
)

export type DatasetEventCollection = Static<typeof DatasetEventCollectionSchema>

export const ErrorSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    instance: Type.Optional(
      Type.String({
        description:
          'A URI reference that identifies the specific occurrence of the problem. It may or may\nnot yield further information if dereferenced.\n',
      }),
    ),
    status: Type.Number({
      description:
        'The HTTP status code generated by the API server for this occurrence of the problem.',
    }),
    title: Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    type: Type.String({
      description:
        'A URI reference [RFC3986] that identifies the problem type. This specification\nencourages that, when dereferenced, it provide human-readable documentation for\nthe problem type.\n',
    }),
  },
  {
    ref: 'Error',
    description: '[RFC7807](https://tools.ietf.org/html/rfc7807) compliant response.\n',
  },
)

export type Error = Static<typeof ErrorSchema>

export const EventLogSchema = Type.Object(
  {
    dag_id: Type.Optional(
      Type.Union([Type.String({ description: 'The DAG ID', readOnly: true }), Type.Null()]),
    ),
    event: Type.Optional(
      Type.String({ description: 'A key describing the type of event.', readOnly: true }),
    ),
    event_log_id: Type.Optional(Type.Integer({ description: 'The event log ID', readOnly: true })),
    execution_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the event was dispatched for an object having execution_date, the value of this field.\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    extra: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Other information that was not included in the other fields, e.g. the complete CLI command.\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    owner: Type.Optional(
      Type.String({
        description: 'Name of the user who triggered these events a.',
        readOnly: true,
      }),
    ),
    task_id: Type.Optional(
      Type.Union([Type.String({ description: 'The DAG ID', readOnly: true }), Type.Null()]),
    ),
    when: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when these events happened.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'EventLog', description: 'Log of user operations via CLI or Web UI.' },
)

export type EventLog = Static<typeof EventLogSchema>

export const EventLogCollectionSchema = Type.Intersect(
  [Type.Object({ event_logs: Type.Optional(Type.Array(EventLogSchema)) }), CollectionInfoSchema],
  {
    ref: 'EventLogCollection',
    description:
      "Collection of event logs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export type EventLogCollection = Static<typeof EventLogCollectionSchema>

export const ExtraLinkSchema = Type.Object(
  {
    class_ref: Type.Optional(ClassReferenceSchema),
    href: Type.Optional(Type.String({ readOnly: true })),
    name: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'ExtraLink',
    description: 'Additional links containing additional information about the task.',
  },
)

export type ExtraLink = Static<typeof ExtraLinkSchema>

export const ExtraLinkCollectionSchema = Type.Object(
  { extra_links: Type.Optional(Type.Array(ExtraLinkSchema)) },
  { ref: 'ExtraLinkCollection', description: 'The collection of extra links.' },
)

export type ExtraLinkCollection = Static<typeof ExtraLinkCollectionSchema>

export const HealthStatusSchema = Type.Union([Type.Literal('healthy'), Type.Literal('unhealthy')], {
  ref: 'HealthStatus',
  description: 'Health status',
})

export type HealthStatus = Static<typeof HealthStatusSchema>

export const MetadatabaseStatusSchema = Type.Object(
  { status: Type.Optional(HealthStatusSchema) },
  { ref: 'MetadatabaseStatus', description: 'The status of the metadatabase.' },
)

export type MetadatabaseStatus = Static<typeof MetadatabaseStatusSchema>

export const SchedulerStatusSchema = Type.Object(
  {
    latest_scheduler_heartbeat: Type.Optional(
      Type.Union([
        Type.String({ description: 'The time the scheduler last do a heartbeat.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(HealthStatusSchema),
  },
  { ref: 'SchedulerStatus', description: 'The status and the latest scheduler heartbeat.' },
)

export type SchedulerStatus = Static<typeof SchedulerStatusSchema>

export const HealthInfoSchema = Type.Object(
  {
    metadatabase: Type.Optional(MetadatabaseStatusSchema),
    scheduler: Type.Optional(SchedulerStatusSchema),
  },
  { ref: 'HealthInfo', description: 'Instance status information.' },
)

export type HealthInfo = Static<typeof HealthInfoSchema>

export const ImportErrorSchema = Type.Object(
  {
    filename: Type.Optional(Type.String({ description: 'The filename', readOnly: true })),
    import_error_id: Type.Optional(
      Type.Integer({ description: 'The import error ID.', readOnly: true }),
    ),
    stack_trace: Type.Optional(
      Type.String({ description: 'The full stackstrace..', readOnly: true }),
    ),
    timestamp: Type.Optional(
      Type.String({ description: 'The time when this error was created.', readOnly: true }),
    ),
  },
  { ref: 'ImportError' },
)

export type ImportError = Static<typeof ImportErrorSchema>

export const ImportErrorCollectionSchema = Type.Intersect(
  [
    Type.Object({ import_errors: Type.Optional(Type.Array(ImportErrorSchema)) }),
    CollectionInfoSchema,
  ],
  {
    ref: 'ImportErrorCollection',
    description:
      "Collection of import errors.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export type ImportErrorCollection = Static<typeof ImportErrorCollectionSchema>

export const JobSchema = Type.Object(
  {
    dag_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    end_date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    executor_class: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hostname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    job_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    latest_heartbeat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    start_date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unixname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Job' },
)

export type Job = Static<typeof JobSchema>

export const ListDagRunsFormSchema = Type.Object(
  {
    dag_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
      }),
    ),
    end_date_gte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects greater or equal the specified date.\n\nThis can be combined with end_date_lte parameter to receive only the selected period.\n',
      }),
    ),
    end_date_lte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects less than or equal to the specified date.\n\nThis can be combined with end_date_gte parameter to receive only the selected period.\n',
      }),
    ),
    execution_date_gte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte key to receive only the selected period.\n',
      }),
    ),
    execution_date_lte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte key to receive only the selected period.\n',
      }),
    ),
    order_by: Type.Optional(
      Type.String({
        description:
          'The name of the field to order the results by. Prefix a field name\nwith `-` to reverse the sort order.\n\n*New in version 2.1.0*\n',
      }),
    ),
    page_limit: Type.Optional(
      Type.Integer({ minimum: 1, description: 'The numbers of items to return.', default: 100 }),
    ),
    page_offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of items to skip before starting to collect the result set.',
      }),
    ),
    start_date_gte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte key to receive only the selected period.\n',
      }),
    ),
    start_date_lte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period\n',
      }),
    ),
    states: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Return objects with specific states.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
      }),
    ),
  },
  { ref: 'ListDagRunsForm' },
)

export type ListDagRunsForm = Static<typeof ListDagRunsFormSchema>

export const TaskStateSchema = Type.Union(
  [
    Type.Literal('success'),
    Type.Literal('running'),
    Type.Literal('failed'),
    Type.Literal('upstream_failed'),
    Type.Literal('skipped'),
    Type.Literal('up_for_retry'),
    Type.Literal('up_for_reschedule'),
    Type.Literal('queued'),
    Type.Literal('none'),
    Type.Literal('scheduled'),
    Type.Literal('deferred'),
    Type.Literal('removed'),
    Type.Literal('restarting'),
  ],
  {
    ref: 'TaskState',
    description:
      "Task state.\n\n*Changed in version 2.0.2*&#58; 'removed' is added as a possible value.\n\n*Changed in version 2.2.0*&#58; 'deferred' is added as a possible value.\n\n*Changed in version 2.4.0*&#58; 'sensing' state has been removed.\n*Changed in version 2.4.2*&#58; 'restarting' is added as a possible value\n",
  },
)

export type TaskState = Static<typeof TaskStateSchema>

export const ListTaskInstanceFormSchema = Type.Object(
  {
    dag_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
      }),
    ),
    duration_gte: Type.Optional(
      Type.Number({
        description:
          'Returns objects greater than or equal to the specified values.\n\nThis can be combined with duration_lte parameter to receive only the selected period.\n',
      }),
    ),
    duration_lte: Type.Optional(
      Type.Number({
        description:
          'Returns objects less than or equal to the specified values.\n\nThis can be combined with duration_gte parameter to receive only the selected range.\n',
      }),
    ),
    end_date_gte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
      }),
    ),
    end_date_lte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects less than or equal to the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
      }),
    ),
    execution_date_gte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte parameter to receive only the selected period.\n',
      }),
    ),
    execution_date_lte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte parameter to receive only the selected period.\n',
      }),
    ),
    pool: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The value can be repeated to retrieve multiple matching values (OR condition).',
      }),
    ),
    queue: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The value can be repeated to retrieve multiple matching values (OR condition).',
      }),
    ),
    start_date_gte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
      }),
    ),
    start_date_lte: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
      }),
    ),
    state: Type.Optional(
      Type.Array(TaskStateSchema, {
        description:
          'The value can be repeated to retrieve multiple matching values (OR condition).',
      }),
    ),
  },
  { ref: 'ListTaskInstanceForm' },
)

export type ListTaskInstanceForm = Static<typeof ListTaskInstanceFormSchema>

export const PluginCollectionItemSchema = Type.Object(
  {
    appbuilder_menu_items: Type.Optional(
      Type.Array(Type.Union([Type.Object({}), Type.Null()]), {
        description: 'The Flask Appbuilder menu items',
      }),
    ),
    appbuilder_views: Type.Optional(
      Type.Array(Type.Union([Type.Object({}), Type.Null()]), {
        description: 'The appuilder views',
      }),
    ),
    executors: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), { description: 'The plugin executors' }),
    ),
    flask_blueprints: Type.Optional(
      Type.Array(Type.Union([Type.Object({}), Type.Null()]), {
        description: 'The flask blueprints',
      }),
    ),
    global_operator_extra_links: Type.Optional(
      Type.Array(Type.Union([Type.Object({}), Type.Null()]), {
        description: 'The global operator extra links',
      }),
    ),
    hooks: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), { description: 'The plugin hooks' }),
    ),
    macros: Type.Optional(
      Type.Array(Type.Union([Type.Object({}), Type.Null()]), { description: 'The plugin macros' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the plugin' })),
    operator_extra_links: Type.Optional(
      Type.Array(Type.Union([Type.Object({}), Type.Null()]), {
        description: 'Operator extra links',
      }),
    ),
    source: Type.Optional(
      Type.Union([Type.String({ description: 'The plugin source' }), Type.Null()]),
    ),
  },
  { ref: 'PluginCollectionItem', description: 'A plugin Item.\n\n*New in version 2.1.0*\n' },
)

export type PluginCollectionItem = Static<typeof PluginCollectionItemSchema>

export const PluginCollectionSchema = Type.Intersect(
  [
    Type.Object({ plugins: Type.Optional(Type.Array(PluginCollectionItemSchema)) }),
    CollectionInfoSchema,
  ],
  { ref: 'PluginCollection', description: 'A collection of plugin.\n\n*New in version 2.1.0*\n' },
)

export type PluginCollection = Static<typeof PluginCollectionSchema>

export const PoolSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the pool.\n\n*New in version 2.3.0*\n' }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ description: 'The name of pool.' })),
    occupied_slots: Type.Optional(
      Type.Integer({
        description: 'The number of slots used by running/queued tasks at the moment.',
        readOnly: true,
      }),
    ),
    open_slots: Type.Optional(
      Type.Integer({ description: 'The number of free slots at the moment.', readOnly: true }),
    ),
    queued_slots: Type.Optional(
      Type.Integer({
        description: 'The number of slots used by queued tasks at the moment.',
        readOnly: true,
      }),
    ),
    slots: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
      }),
    ),
    used_slots: Type.Optional(
      Type.Integer({
        description: 'The number of slots used by running tasks at the moment.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Pool', description: 'The pool' },
)

export type Pool = Static<typeof PoolSchema>

export const PoolCollectionSchema = Type.Intersect(
  [Type.Object({ pools: Type.Optional(Type.Array(PoolSchema)) }), CollectionInfoSchema],
  {
    ref: 'PoolCollection',
    description:
      "Collection of pools.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export type PoolCollection = Static<typeof PoolCollectionSchema>

export const ProviderSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the provider.' })),
    package_name: Type.Optional(Type.String({ description: 'The package name of the provider.' })),
    version: Type.Optional(Type.String({ description: 'The version of the provider.' })),
  },
  { ref: 'Provider', description: 'The provider\n\n*New in version 2.1.0*\n' },
)

export type Provider = Static<typeof ProviderSchema>

export const ProviderCollectionSchema = Type.Object(
  { providers: Type.Optional(Type.Array(ProviderSchema)) },
  {
    ref: 'ProviderCollection',
    description: 'Collection of providers.\n\n*New in version 2.1.0*\n',
  },
)

export type ProviderCollection = Static<typeof ProviderCollectionSchema>

export const RoleSchema = Type.Object(
  {
    actions: Type.Optional(Type.Array(ActionResourceSchema)),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          "The name of the role\n\n*Changed in version 2.3.0*&#58; A minimum character length requirement ('minLength') is added.\n",
      }),
    ),
  },
  { ref: 'Role', description: 'a role item.\n\n*New in version 2.1.0*\n' },
)

export type Role = Static<typeof RoleSchema>

export const RoleCollectionSchema = Type.Intersect(
  [Type.Object({ roles: Type.Optional(Type.Array(RoleSchema)) }), CollectionInfoSchema],
  { ref: 'RoleCollection', description: 'A collection of roles.\n\n*New in version 2.1.0*\n' },
)

export type RoleCollection = Static<typeof RoleCollectionSchema>

export const SLAMissSchema = Type.Union([
  Type.Object(
    {
      dag_id: Type.Optional(Type.String({ description: 'The DAG ID.' })),
      description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      email_sent: Type.Optional(Type.Boolean()),
      execution_date: Type.Optional(Type.String()),
      notification_sent: Type.Optional(Type.Boolean()),
      task_id: Type.Optional(Type.String({ description: 'The task ID.', readOnly: true })),
      timestamp: Type.Optional(Type.String()),
    },
    { ref: 'SLAMiss' },
  ),
  Type.Null(),
])

export type SLAMiss = Static<typeof SLAMissSchema>

export const SetDagRunNoteSchema = Type.Object(
  {
    note: Type.Optional(
      Type.String({ description: 'Custom notes left by users for this Dag Run.' }),
    ),
  },
  { ref: 'SetDagRunNote' },
)

export type SetDagRunNote = Static<typeof SetDagRunNoteSchema>

export const SetTaskInstanceNoteSchema = Type.Object(
  { note: Type.String({ description: 'The custom note to set for this Task Instance.' }) },
  { ref: 'SetTaskInstanceNote' },
)

export type SetTaskInstanceNote = Static<typeof SetTaskInstanceNoteSchema>

export const TriggerRuleSchema = Type.Union(
  [
    Type.Literal('all_success'),
    Type.Literal('all_failed'),
    Type.Literal('all_done'),
    Type.Literal('one_success'),
    Type.Literal('one_failed'),
    Type.Literal('none_failed'),
    Type.Literal('none_skipped'),
    Type.Literal('none_failed_or_skipped'),
    Type.Literal('none_failed_min_one_success'),
    Type.Literal('dummy'),
  ],
  {
    ref: 'TriggerRule',
    description:
      "Trigger rule.\n\n*Changed in version 2.2.0*&#58; 'none_failed_min_one_success' is added as a possible value.\n",
  },
)

export type TriggerRule = Static<typeof TriggerRuleSchema>

export const WeightRuleSchema = Type.Union(
  [Type.Literal('downstream'), Type.Literal('upstream'), Type.Literal('absolute')],
  { ref: 'WeightRule', description: 'Weight rule.' },
)

export type WeightRule = Static<typeof WeightRuleSchema>

export const TaskSchema = Type.Object(
  {
    class_ref: Type.Optional(ClassReferenceSchema),
    depends_on_past: Type.Optional(Type.Boolean({ readOnly: true })),
    downstream_task_ids: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
    end_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    execution_timeout: Type.Optional(Type.Union([TimeDeltaSchema, Type.Null()])),
    extra_links: Type.Optional(
      Type.Array(Type.Object({ class_ref: Type.Optional(ClassReferenceSchema) }), {
        readOnly: true,
      }),
    ),
    is_mapped: Type.Optional(Type.Boolean({ readOnly: true })),
    owner: Type.Optional(Type.String({ readOnly: true })),
    pool: Type.Optional(Type.String({ readOnly: true })),
    pool_slots: Type.Optional(Type.Number({ readOnly: true })),
    priority_weight: Type.Optional(Type.Number({ readOnly: true })),
    queue: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    retries: Type.Optional(Type.Number({ readOnly: true })),
    retry_delay: Type.Optional(Type.Union([TimeDeltaSchema, Type.Null()])),
    retry_exponential_backoff: Type.Optional(Type.Boolean({ readOnly: true })),
    start_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    sub_dag: Type.Optional(DAGSchema),
    task_id: Type.Optional(Type.String({ readOnly: true })),
    template_fields: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
    trigger_rule: Type.Optional(TriggerRuleSchema),
    ui_color: Type.Optional(ColorSchema),
    ui_fgcolor: Type.Optional(ColorSchema),
    wait_for_downstream: Type.Optional(Type.Boolean({ readOnly: true })),
    weight_rule: Type.Optional(WeightRuleSchema),
  },
  {
    ref: 'Task',
    description:
      'For details see:\n[airflow.models.BaseOperator](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.BaseOperator)\n',
  },
)

export type Task = Static<typeof TaskSchema>

export const TaskCollectionSchema = Type.Object(
  { tasks: Type.Optional(Type.Array(TaskSchema)) },
  { ref: 'TaskCollection', description: 'Collection of tasks.' },
)

export type TaskCollection = Static<typeof TaskCollectionSchema>

export const TriggerSchema = Type.Object(
  {
    classpath: Type.Optional(Type.String()),
    created_date: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    kwargs: Type.Optional(Type.String()),
    triggerer_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Trigger' },
)

export type Trigger = Static<typeof TriggerSchema>

export const TaskInstanceSchema = Type.Object(
  {
    dag_id: Type.Optional(Type.String()),
    dag_run_id: Type.Optional(
      Type.String({
        description: 'The DagRun ID for this task instance\n\n*New in version 2.3.0*\n',
      }),
    ),
    duration: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    end_date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    execution_date: Type.Optional(Type.String()),
    executor_config: Type.Optional(Type.String()),
    hostname: Type.Optional(Type.String()),
    map_index: Type.Optional(Type.Integer()),
    max_tries: Type.Optional(Type.Integer()),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Contains manually entered notes by the user about the TaskInstance.\n\n*New in version 2.5.0*\n',
        }),
        Type.Null(),
      ]),
    ),
    operator: Type.Optional(
      Type.Union([
        Type.String({ description: '*Changed in version 2.1.1*&#58; Field becomes nullable.\n' }),
        Type.Null(),
      ]),
    ),
    pid: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pool: Type.Optional(Type.String()),
    pool_slots: Type.Optional(Type.Integer()),
    priority_weight: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    queue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    queued_when: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rendered_fields: Type.Optional(
      Type.Object(
        {},
        { description: 'JSON object describing rendered fields.\n\n*New in version 2.3.0*\n' },
      ),
    ),
    sla_miss: Type.Optional(Type.Union([SLAMissSchema, Type.Null()])),
    start_date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([TaskStateSchema, Type.Null()])),
    task_id: Type.Optional(Type.String()),
    trigger: Type.Optional(Type.Union([TriggerSchema, Type.Null()])),
    triggerer_job: Type.Optional(Type.Union([JobSchema, Type.Null()])),
    try_number: Type.Optional(Type.Integer()),
    unixname: Type.Optional(Type.String()),
  },
  { ref: 'TaskInstance' },
)

export type TaskInstance = Static<typeof TaskInstanceSchema>

export const TaskInstanceCollectionSchema = Type.Intersect(
  [
    Type.Object({ task_instances: Type.Optional(Type.Array(TaskInstanceSchema)) }),
    CollectionInfoSchema,
  ],
  {
    ref: 'TaskInstanceCollection',
    description:
      "Collection of task instances.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export type TaskInstanceCollection = Static<typeof TaskInstanceCollectionSchema>

export const TaskInstanceReferenceSchema = Type.Object(
  {
    dag_id: Type.Optional(Type.String({ description: 'The DAG ID.', readOnly: true })),
    dag_run_id: Type.Optional(Type.String({ description: 'The DAG run ID.', readOnly: true })),
    execution_date: Type.Optional(Type.String({ readOnly: true })),
    task_id: Type.Optional(Type.String({ description: 'The task ID.', readOnly: true })),
  },
  { ref: 'TaskInstanceReference' },
)

export type TaskInstanceReference = Static<typeof TaskInstanceReferenceSchema>

export const TaskInstanceReferenceCollectionSchema = Type.Object(
  { task_instances: Type.Optional(Type.Array(TaskInstanceReferenceSchema)) },
  { ref: 'TaskInstanceReferenceCollection' },
)

export type TaskInstanceReferenceCollection = Static<typeof TaskInstanceReferenceCollectionSchema>

export const UpdateDagRunStateSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union([Type.Literal('success'), Type.Literal('failed'), Type.Literal('queued')], {
        description: 'The state to set this DagRun',
      }),
    ),
  },
  {
    ref: 'UpdateDagRunState',
    description: 'Modify the state of a DAG run.\n\n*New in version 2.2.0*\n',
  },
)

export type UpdateDagRunState = Static<typeof UpdateDagRunStateSchema>

export const UpdateTaskInstanceSchema = Type.Object(
  {
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
        default: false,
      }),
    ),
    new_state: Type.Optional(
      Type.Union([Type.Literal('success'), Type.Literal('failed')], {
        description: 'Expected new state.',
      }),
    ),
  },
  { ref: 'UpdateTaskInstance' },
)

export type UpdateTaskInstance = Static<typeof UpdateTaskInstanceSchema>

export const UpdateTaskInstancesStateSchema = Type.Object(
  {
    dag_run_id: Type.Optional(
      Type.String({
        description:
          "The task instance's DAG run ID. Either set this or execution_date but not both.\n\n*New in version 2.3.0*\n",
      }),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be affected, but won't be modified in any way.\n",
        default: true,
      }),
    ),
    execution_date: Type.Optional(
      Type.String({
        description: 'The execution date. Either set this or dag_run_id but not both.',
      }),
    ),
    include_downstream: Type.Optional(
      Type.Boolean({ description: 'If set to true, downstream tasks are also affected.' }),
    ),
    include_future: Type.Optional(
      Type.Boolean({
        description: 'If set to True, also tasks from future DAG Runs are affected.',
      }),
    ),
    include_past: Type.Optional(
      Type.Boolean({ description: 'If set to True, also tasks from past DAG Runs are affected.' }),
    ),
    include_upstream: Type.Optional(
      Type.Boolean({ description: 'If set to true, upstream tasks are also affected.' }),
    ),
    new_state: Type.Optional(
      Type.Union([Type.Literal('success'), Type.Literal('failed')], {
        description: 'Expected new state.',
      }),
    ),
    task_id: Type.Optional(Type.String({ description: 'The task ID.' })),
  },
  { ref: 'UpdateTaskInstancesState' },
)

export type UpdateTaskInstancesState = Static<typeof UpdateTaskInstancesStateSchema>

export const UserCollectionItemSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the user is active', readOnly: true }),
        Type.Null(),
      ]),
    ),
    changed_on: Type.Optional(
      Type.Union([
        Type.String({ description: 'The date user was changed', readOnly: true }),
        Type.Null(),
      ]),
    ),
    created_on: Type.Optional(
      Type.Union([
        Type.String({ description: 'The date user was created', readOnly: true }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          "The user's email.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
      }),
    ),
    failed_login_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The number of times the login failed', readOnly: true }),
        Type.Null(),
      ]),
    ),
    first_name: Type.Optional(
      Type.String({
        description:
          "The user's first name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
      }),
    ),
    last_login: Type.Optional(
      Type.Union([
        Type.String({ description: 'The last user login', readOnly: true }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(
      Type.String({
        description:
          "The user's last name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
      }),
    ),
    login_count: Type.Optional(
      Type.Union([Type.Integer({ description: 'The login count', readOnly: true }), Type.Null()]),
    ),
    roles: Type.Optional(
      Type.Array(Type.Union([Type.Object({ name: Type.Optional(Type.String()) }), Type.Null()]), {
        description:
          'User roles.\n\n*Changed in version 2.2.0*&#58; Field is no longer read-only.\n',
      }),
    ),
    username: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          "The username.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
      }),
    ),
  },
  { ref: 'UserCollectionItem', description: 'A user object.\n\n*New in version 2.1.0*\n' },
)

export type UserCollectionItem = Static<typeof UserCollectionItemSchema>

export const UserSchema = Type.Intersect(
  [
    UserCollectionItemSchema,
    Type.Object({ password: Type.Optional(Type.String({ writeOnly: true })) }),
  ],
  { ref: 'User', description: 'A user object with sensitive data.\n\n*New in version 2.1.0*\n' },
)

export type User = Static<typeof UserSchema>

export const UserCollectionSchema = Type.Intersect(
  [
    Type.Object({ users: Type.Optional(Type.Array(UserCollectionItemSchema)) }),
    CollectionInfoSchema,
  ],
  { ref: 'UserCollection', description: 'Collection of users.\n\n*New in version 2.1.0*\n' },
)

export type UserCollection = Static<typeof UserCollectionSchema>

export const VariableCollectionItemSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description of the variable.\n\n*New in version 2.4.0*\n',
        }),
        Type.Null(),
      ]),
    ),
    key: Type.Optional(Type.String()),
  },
  {
    ref: 'VariableCollectionItem',
    description:
      'XCom entry collection item.\nThe value field are only available when retrieving a single object due to the sensitivity of this data.',
  },
)

export type VariableCollectionItem = Static<typeof VariableCollectionItemSchema>

export const VariableSchema = Type.Intersect(
  [VariableCollectionItemSchema, Type.Object({ value: Type.Optional(Type.String()) })],
  { ref: 'Variable', description: 'Full representation of Variable' },
)

export type Variable = Static<typeof VariableSchema>

export const VariableCollectionSchema = Type.Intersect(
  [
    Type.Object({ variables: Type.Optional(Type.Array(VariableCollectionItemSchema)) }),
    CollectionInfoSchema,
  ],
  {
    ref: 'VariableCollection',
    description:
      "Collection of variables.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export type VariableCollection = Static<typeof VariableCollectionSchema>

export const VersionInfoSchema = Type.Object(
  {
    git_version: Type.Optional(
      Type.Union([
        Type.String({ description: 'The git version (including git commit hash)' }),
        Type.Null(),
      ]),
    ),
    version: Type.Optional(Type.String({ description: 'The version of Airflow' })),
  },
  { ref: 'VersionInfo', description: 'Version information.' },
)

export type VersionInfo = Static<typeof VersionInfoSchema>

export const XComCollectionItemSchema = Type.Object(
  {
    dag_id: Type.Optional(Type.String()),
    execution_date: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    task_id: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
  },
  {
    ref: 'XComCollectionItem',
    description:
      'XCom entry collection item.\n\nThe value field is only available when reading a single object due to the size of the value.\n',
  },
)

export type XComCollectionItem = Static<typeof XComCollectionItemSchema>

export const XComSchema = Type.Intersect(
  [
    XComCollectionItemSchema,
    Type.Object({ value: Type.Optional(Type.String({ description: 'The value' })) }),
  ],
  { ref: 'XCom', description: 'Full representations of XCom entry.' },
)

export type XCom = Static<typeof XComSchema>

export const XComCollectionSchema = Type.Intersect(
  [
    Type.Object({ xcom_entries: Type.Optional(Type.Array(XComCollectionItemSchema)) }),
    CollectionInfoSchema,
  ],
  {
    ref: 'XComCollection',
    description:
      "Collection of XCom entries.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export type XComCollection = Static<typeof XComCollectionSchema>

export const ConnectionIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ContinuationTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DAGIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DAGRunIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DatasetURIParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EventLogIDParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FileTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterDatasetIDParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FilterDurationGTEParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FilterDurationLTEParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FilterEndDateGTEParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const FilterEndDateLTEParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const FilterExecutionDateGTEParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const FilterExecutionDateLTEParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const FilterMapIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FilterPoolParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const FilterQueueParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const FilterSourceDAGIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterSourceMapIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FilterSourceRunIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterSourceTaskIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterStartDateGTEParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const FilterStartDateLTEParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const FilterStateParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const FilterTagsParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const FullContentParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ImportErrorIDParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const MapIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OnlyActiveParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const OrderByParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageOffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PoolNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RoleNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TaskIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TaskTryNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const UpdateMaskParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const UsernameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VariableKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XComKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }
export const GoogleOpenIdSecurityScheme = {
  openIdConnectUrl: 'https://accounts.google.com/.well-known/openid-configuration',
  type: 'openIdConnect',
}
export const KerberosSecurityScheme = { scheme: 'negotiate', type: 'http' }

export const AlreadyExistsResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'An existing resource conflicts with the request.',
}
export const BadRequestResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Client specified an invalid argument.',
}
export const MethodNotAllowedResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Request method is known by the server but is not supported by the target resource.',
}
export const NotAcceptableResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'A specified Accept header is not allowed.',
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'A specified resource is not found.',
}
export const PermissionDeniedResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Client does not have sufficient permission.',
}
export const UnauthenticatedResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Request not authenticated due to missing, invalid, authentication info.',
}
export const UnknownResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Unknown server error.',
}
