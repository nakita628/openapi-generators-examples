import { t } from 'elysia'

export const ActionSchema = t.Object(
  { name: t.Optional(t.String({ description: 'The name of the permission "action"' })) },
  { description: 'An action Item.\n\n*New in version 2.1.0*\n' },
)

export const CollectionInfoSchema = t.Object(
  {
    total_entries: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Count of objects in the current result set.',
      }),
    ),
  },
  { description: 'Metadata about collection.' },
)

export const ActionCollectionSchema = t.Intersect(
  [t.Object({ actions: t.Optional(t.Array(ActionSchema)) }), CollectionInfoSchema],
  { description: 'A collection of actions.\n\n*New in version 2.1.0*\n' },
)

export const ResourceSchema = t.Object(
  { name: t.Optional(t.String({ description: 'The name of the resource' })) },
  { description: 'A resource on which permissions are granted.\n\n*New in version 2.1.0*\n' },
)

export const ActionResourceSchema = t.Object(
  { action: t.Optional(ActionSchema), resource: t.Optional(ResourceSchema) },
  { description: 'The Action-Resource item.\n\n*New in version 2.1.0*\n' },
)

export const DagStateSchema = t.UnionEnum(['queued', 'running', 'success', 'failed'], {
  description:
    "DAG State.\n\n*Changed in version 2.1.3*&#58; 'queued' is added as a possible value.\n",
  default: undefined,
})

export const BasicDAGRunSchema = t.Object({
  dag_id: t.ReadonlyOptional(t.String({ readOnly: true })),
  data_interval_end: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  data_interval_start: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  end_date: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  logical_date: t.Optional(
    t.Date({
      description:
        'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
    }),
  ),
  run_id: t.Optional(t.String({ description: 'Run ID.\n' })),
  start_date: t.ReadonlyOptional(
    t.Union([
      t.Date({
        description:
          'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  state: t.ReadonlyOptional(DagStateSchema),
})

export const ClassReferenceSchema = t.Object(
  {
    class_name: t.ReadonlyOptional(t.String({ readOnly: true })),
    module_path: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { description: 'Class reference' },
)

export const ClearDagRunSchema = t.Object({
  dry_run: t.Optional(
    t.Boolean({
      description:
        "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
      default: true,
    }),
  ),
})

export const ClearTaskInstancesSchema = t.Object({
  dag_run_id: t.Optional(
    t.Union([t.String({ description: 'The DagRun ID for this task instance' }), t.Null()]),
  ),
  dry_run: t.Optional(
    t.Boolean({
      description:
        "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
      default: true,
    }),
  ),
  end_date: t.Optional(t.String({ description: 'The maximum execution date to clear.' })),
  include_downstream: t.Optional(
    t.Boolean({
      description: 'If set to true, downstream tasks are also affected.',
      default: false,
    }),
  ),
  include_future: t.Optional(
    t.Boolean({
      description: 'If set to True, also tasks from future DAG Runs are affected.',
      default: false,
    }),
  ),
  include_parentdag: t.Optional(
    t.Boolean({ description: 'Clear tasks in the parent dag of the subdag.' }),
  ),
  include_past: t.Optional(
    t.Boolean({
      description: 'If set to True, also tasks from past DAG Runs are affected.',
      default: false,
    }),
  ),
  include_subdags: t.Optional(
    t.Boolean({
      description:
        'Clear tasks in subdags and clear external tasks indicated by ExternalTaskMarker.',
    }),
  ),
  include_upstream: t.Optional(
    t.Boolean({ description: 'If set to true, upstream tasks are also affected.', default: false }),
  ),
  only_failed: t.Optional(t.Boolean({ description: 'Only clear failed tasks.', default: true })),
  only_running: t.Optional(t.Boolean({ description: 'Only clear running tasks.', default: false })),
  reset_dag_runs: t.Optional(t.Boolean({ description: 'Set state of DAG runs to RUNNING.' })),
  start_date: t.Optional(t.String({ description: 'The minimum execution date to clear.' })),
  task_ids: t.Optional(
    t.Array(t.String(), {
      minItems: 1,
      description: 'A list of task ids to clear.\n\n*New in version 2.1.0*\n',
    }),
  ),
})

export const ColorSchema = t.String({
  pattern: '^#[a-fA-F0-9]{3,6}$',
  description: 'Color in hexadecimal notation.',
})

export const ConfigOptionSchema = t.Object(
  {
    key: t.ReadonlyOptional(t.String({ readOnly: true })),
    value: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { description: 'The option of configuration.' },
)

export const ConfigSectionSchema = t.Object(
  {
    name: t.ReadonlyOptional(t.String({ readOnly: true })),
    options: t.Optional(t.Array(ConfigOptionSchema)),
  },
  { description: 'The section of configuration.' },
)

export const ConfigSchema = t.Object(
  { sections: t.Optional(t.Array(ConfigSectionSchema)) },
  { description: 'The configuration.' },
)

export const ConnectionCollectionItemSchema = t.Object(
  {
    conn_type: t.Optional(t.String({ description: 'The connection type.' })),
    connection_id: t.Optional(t.String({ description: 'The connection ID.' })),
    description: t.Optional(
      t.Union([t.String({ description: 'The description of the connection.' }), t.Null()]),
    ),
    host: t.Optional(t.Union([t.String({ description: 'Host of the connection.' }), t.Null()])),
    login: t.Optional(t.Union([t.String({ description: 'Login of the connection.' }), t.Null()])),
    port: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Port of the connection.' }),
        t.Null(),
      ]),
    ),
    schema: t.Optional(t.Union([t.String({ description: 'Schema of the connection.' }), t.Null()])),
  },
  {
    description:
      'Connection collection item.\nThe password and extra fields are only available when retrieving a single object due to the sensitivity of this data.\n',
  },
)

export const ConnectionSchema = t.Intersect(
  [
    ConnectionCollectionItemSchema,
    t.Object({
      extra: t.Optional(
        t.Union([
          t.String({
            description: 'Other values that cannot be put into another field, e.g. RSA keys.',
          }),
          t.Null(),
        ]),
      ),
      password: t.Optional(
        t.String({ description: 'Password of the connection.', writeOnly: true }),
      ),
    }),
  ],
  { description: 'Full representation of the connection.' },
)

export const ConnectionCollectionSchema = t.Intersect(
  [
    t.Object({ connections: t.Optional(t.Array(ConnectionCollectionItemSchema)) }),
    CollectionInfoSchema,
  ],
  {
    description:
      "Collection of connections.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export const ConnectionTestSchema = t.Object(
  {
    message: t.Optional(
      t.String({ description: 'The success or failure message of the request.' }),
    ),
    status: t.Optional(t.Boolean({ description: 'The status of the request.' })),
  },
  { description: 'Connection test results.\n\n*New in version 2.2.0*\n' },
)

export const CronExpressionSchema = t.Union([
  t.Object({ __type: t.String(), value: t.String() }, { description: 'Cron expression' }),
  t.Null(),
])

export const TimeDeltaSchema = t.Object(
  {
    __type: t.String(),
    days: t.Integer({ maximum: 9007199254740991 }),
    microseconds: t.Integer({ maximum: 9007199254740991 }),
    seconds: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Time delta' },
)

export const RelativeDeltaSchema = t.Object(
  {
    __type: t.String(),
    day: t.Integer({ maximum: 9007199254740991 }),
    days: t.Integer({ maximum: 9007199254740991 }),
    hour: t.Integer({ maximum: 9007199254740991 }),
    hours: t.Integer({ maximum: 9007199254740991 }),
    leapdays: t.Integer({ maximum: 9007199254740991 }),
    microsecond: t.Integer({ maximum: 9007199254740991 }),
    microseconds: t.Integer({ maximum: 9007199254740991 }),
    minute: t.Integer({ maximum: 9007199254740991 }),
    minutes: t.Integer({ maximum: 9007199254740991 }),
    month: t.Integer({ maximum: 9007199254740991 }),
    months: t.Integer({ maximum: 9007199254740991 }),
    second: t.Integer({ maximum: 9007199254740991 }),
    seconds: t.Integer({ maximum: 9007199254740991 }),
    year: t.Integer({ maximum: 9007199254740991 }),
    years: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Relative delta' },
)

export const ScheduleIntervalSchema = t.Union([
  t.Union([TimeDeltaSchema, RelativeDeltaSchema, CronExpressionSchema], {
    description:
      "Schedule interval. Defines how often DAG runs, this object gets added to your latest task instance's\nexecution_date to figure out the next schedule.\n",
    readOnly: true,
  }),
  t.Null(),
])

export const TagSchema = t.Object({ name: t.Optional(t.String()) }, { description: 'Tag' })

export const DAGSchema = t.Object(
  {
    dag_id: t.ReadonlyOptional(t.String({ description: 'The ID of the DAG.', readOnly: true })),
    default_view: t.ReadonlyOptional(
      t.Union([
        t.String({
          description: 'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    description: t.ReadonlyOptional(
      t.Union([
        t.String({
          description:
            'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    file_token: t.ReadonlyOptional(
      t.String({
        description:
          'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
        readOnly: true,
      }),
    ),
    fileloc: t.ReadonlyOptional(
      t.String({ description: 'The absolute path to the file.', readOnly: true }),
    ),
    has_import_errors: t.ReadonlyOptional(
      t.Union([
        t.Boolean({
          description: 'Whether the DAG has import errors\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    has_task_concurrency_limits: t.ReadonlyOptional(
      t.Union([
        t.Boolean({
          description: 'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    is_active: t.ReadonlyOptional(
      t.Union([
        t.Boolean({
          description:
            'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    is_paused: t.Optional(
      t.Union([t.Boolean({ description: 'Whether the DAG is paused.' }), t.Null()]),
    ),
    is_subdag: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the DAG is SubDAG.', readOnly: true }),
    ),
    last_expired: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description:
            'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    last_parsed_time: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description: 'The last time the DAG was parsed.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    last_pickled: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description: 'The last time the DAG was pickled.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    max_active_runs: t.ReadonlyOptional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    max_active_tasks: t.ReadonlyOptional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    next_dagrun: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description: 'The logical date of the next dag run.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    next_dagrun_create_after: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description:
            'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    next_dagrun_data_interval_end: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description: 'The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    next_dagrun_data_interval_start: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description: 'The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    owners: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
    pickle_id: t.ReadonlyOptional(
      t.Union([
        t.String({
          description: 'Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    root_dag_id: t.ReadonlyOptional(
      t.Union([
        t.String({
          description:
            'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    schedule_interval: t.Optional(ScheduleIntervalSchema),
    scheduler_lock: t.ReadonlyOptional(
      t.Union([
        t.Boolean({
          description:
            'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    tags: t.ReadonlyOptional(
      t.Union([t.Array(TagSchema, { description: 'List of tags.', readOnly: true }), t.Null()]),
    ),
    timetable_description: t.ReadonlyOptional(
      t.Union([
        t.String({
          description: 'Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'DAG' },
)

export const DAGCollectionSchema = t.Intersect(
  [t.Object({ dags: t.Optional(t.Array(DAGSchema)) }), CollectionInfoSchema],
  {
    description:
      "Collection of DAGs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export const TimezoneSchema = t.String()

export const DAGDetailSchema = t.Intersect(
  [
    DAGSchema,
    t.Object({
      catchup: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
      concurrency: t.ReadonlyOptional(t.Number({ readOnly: true })),
      dag_run_timeout: t.Optional(TimeDeltaSchema),
      default_view: t.ReadonlyOptional(t.String({ readOnly: true })),
      doc_md: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
      end_date: t.ReadonlyOptional(
        t.Union([
          t.Date({
            description: "The DAG's end date.\n\n*New in version 2.3.0*.\n",
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      is_paused_upon_creation: t.ReadonlyOptional(
        t.Union([
          t.Boolean({
            description: 'Whether the DAG is paused upon creation.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      last_parsed: t.ReadonlyOptional(
        t.Union([
          t.Date({
            description: 'The last time the DAG was parsed.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      orientation: t.ReadonlyOptional(t.String({ readOnly: true })),
      params: t.ReadonlyOptional(
        t.Object(
          {},
          { description: 'User-specified DAG params.\n\n*New in version 2.0.1*\n', readOnly: true },
        ),
      ),
      render_template_as_native_obj: t.ReadonlyOptional(
        t.Union([
          t.Boolean({
            description:
              'Whether to render templates as native Python objects.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      start_date: t.ReadonlyOptional(
        t.Union([
          t.Date({
            description:
              "The DAG's start date.\n\n*Changed in version 2.0.1*&#58; Field becomes nullable.\n",
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      template_search_path: t.Optional(
        t.Union([
          t.Array(t.String(), {
            description: 'The template search path.\n\n*New in version 2.3.0*\n',
          }),
          t.Null(),
        ]),
      ),
      timezone: t.Optional(TimezoneSchema),
    }),
  ],
  {
    description:
      'DAG details.\n\nFor details see:\n[airflow.models.DAG](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.DAG)\n',
  },
)

export const DAGRunSchema = t.Object({
  conf: t.Optional(
    t.Object(
      {},
      {
        description:
          'JSON object describing additional configuration parameters.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n',
      },
    ),
  ),
  dag_id: t.ReadonlyOptional(t.String({ readOnly: true })),
  dag_run_id: t.Optional(
    t.Union([
      t.String({
        description:
          'Run ID.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nIf not provided, a value will be generated based on execution_date.\n\nIf the specified dag_run_id is in use, the creation request fails with an ALREADY_EXISTS error.\n\nThis together with DAG_ID are a unique key.\n',
      }),
      t.Null(),
    ]),
  ),
  data_interval_end: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  data_interval_start: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  end_date: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  execution_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The execution date. This is the same as logical_date, kept for backwards compatibility.\nIf both this field and logical_date are provided but with different values, the request\nwill fail with an BAD_REQUEST error.\n\n*Changed in version 2.2.0*&#58; Field becomes nullable.\n\n*Deprecated since version 2.2.0*&#58; Use 'logical_date' instead.\n",
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  external_trigger: t.ReadonlyOptional(t.Boolean({ default: true, readOnly: true })),
  last_scheduling_decision: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  logical_date: t.Optional(
    t.Union([
      t.Date({
        description:
          'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
      }),
      t.Null(),
    ]),
  ),
  note: t.Optional(
    t.Union([
      t.String({
        description:
          'Contains manually entered notes by the user about the DagRun.\n\n*New in version 2.5.0*\n',
      }),
      t.Null(),
    ]),
  ),
  run_type: t.ReadonlyOptional(
    t.UnionEnum(['backfill', 'manual', 'scheduled', 'dataset_triggered'], {
      readOnly: true,
      default: undefined,
    }),
  ),
  start_date: t.ReadonlyOptional(
    t.Union([
      t.Date({
        description:
          'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  state: t.ReadonlyOptional(DagStateSchema),
})

export const DAGRunCollectionSchema = t.Intersect(
  [t.Object({ dag_runs: t.Optional(t.Array(DAGRunSchema)) }), CollectionInfoSchema],
  {
    description:
      "Collection of DAG runs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export const DagScheduleDatasetReferenceSchema = t.Object(
  {
    created_at: t.Optional(t.String({ description: 'The dataset reference creation time' })),
    dag_id: t.Optional(
      t.Union([t.String({ description: 'The DAG ID that depends on the dataset.' }), t.Null()]),
    ),
    updated_at: t.Optional(t.String({ description: 'The dataset reference update time' })),
  },
  { description: 'A datasets reference to a downstream DAG.\n\n*New in version 2.4.0*\n' },
)

export const DagWarningSchema = t.Object({
  dag_id: t.ReadonlyOptional(t.String({ description: 'The dag_id.', readOnly: true })),
  message: t.ReadonlyOptional(
    t.String({ description: 'The message for the dag warning.', readOnly: true }),
  ),
  timestamp: t.ReadonlyOptional(
    t.String({ description: 'The time when this warning was logged.', readOnly: true }),
  ),
  warning_type: t.ReadonlyOptional(
    t.String({ description: 'The warning type for the dag warning.', readOnly: true }),
  ),
})

export const DagWarningCollectionSchema = t.Intersect(
  [t.Object({ import_errors: t.Optional(t.Array(DagWarningSchema)) }), CollectionInfoSchema],
  { description: 'Collection of DAG warnings.\n' },
)

export const TaskOutletDatasetReferenceSchema = t.Object(
  {
    created_at: t.Optional(t.String({ description: 'The dataset creation time' })),
    dag_id: t.Optional(
      t.Union([t.String({ description: 'The DAG ID that updates the dataset.' }), t.Null()]),
    ),
    task_id: t.Optional(
      t.Union([t.String({ description: 'The task ID that updates the dataset.' }), t.Null()]),
    ),
    updated_at: t.Optional(t.String({ description: 'The dataset update time' })),
  },
  { description: 'A datasets reference to an upstream task.\n\n*New in version 2.4.0*\n' },
)

export const DatasetSchema = t.Object(
  {
    consuming_dags: t.Optional(t.Array(DagScheduleDatasetReferenceSchema)),
    created_at: t.Optional(t.String({ description: 'The dataset creation time' })),
    extra: t.Optional(t.Union([t.Object({}, { description: 'The dataset extra' }), t.Null()])),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The dataset id' })),
    producing_tasks: t.Optional(t.Array(TaskOutletDatasetReferenceSchema)),
    updated_at: t.Optional(t.String({ description: 'The dataset update time' })),
    uri: t.Optional(t.String({ description: 'The dataset uri' })),
  },
  { description: 'A dataset item.\n\n*New in version 2.4.0*\n' },
)

export const DatasetCollectionSchema = t.Intersect(
  [t.Object({ datasets: t.Optional(t.Array(DatasetSchema)) }), CollectionInfoSchema],
  { description: 'A collection of datasets.\n\n*New in version 2.4.0*\n' },
)

export const DatasetEventSchema = t.Object(
  {
    created_dagruns: t.Optional(t.Array(BasicDAGRunSchema)),
    dataset_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The dataset id' })),
    dataset_uri: t.Optional(t.String({ description: 'The URI of the dataset' })),
    extra: t.Optional(
      t.Union([t.Object({}, { description: 'The dataset event extra' }), t.Null()]),
    ),
    source_dag_id: t.Optional(
      t.Union([t.String({ description: 'The DAG ID that updated the dataset.' }), t.Null()]),
    ),
    source_map_index: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The task map index that updated the dataset.',
        }),
        t.Null(),
      ]),
    ),
    source_run_id: t.Optional(
      t.Union([t.String({ description: 'The DAG run ID that updated the dataset.' }), t.Null()]),
    ),
    source_task_id: t.Optional(
      t.Union([t.String({ description: 'The task ID that updated the dataset.' }), t.Null()]),
    ),
    timestamp: t.Optional(t.String({ description: 'The dataset event creation time' })),
  },
  { description: 'A dataset event.\n\n*New in version 2.4.0*\n' },
)

export const DatasetEventCollectionSchema = t.Intersect(
  [t.Object({ dataset_events: t.Optional(t.Array(DatasetEventSchema)) }), CollectionInfoSchema],
  { description: 'A collection of dataset events.\n\n*New in version 2.4.0*\n' },
)

export const ErrorSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    instance: t.Optional(
      t.String({
        description:
          'A URI reference that identifies the specific occurrence of the problem. It may or may\nnot yield further information if dereferenced.\n',
      }),
    ),
    status: t.Number({
      description:
        'The HTTP status code generated by the API server for this occurrence of the problem.',
    }),
    title: t.String({ description: 'A short, human-readable summary of the problem type.' }),
    type: t.String({
      description:
        'A URI reference [RFC3986] that identifies the problem type. This specification\nencourages that, when dereferenced, it provide human-readable documentation for\nthe problem type.\n',
    }),
  },
  { description: '[RFC7807](https://tools.ietf.org/html/rfc7807) compliant response.\n' },
)

export const EventLogSchema = t.Object(
  {
    dag_id: t.ReadonlyOptional(
      t.Union([t.String({ description: 'The DAG ID', readOnly: true }), t.Null()]),
    ),
    event: t.ReadonlyOptional(
      t.String({ description: 'A key describing the type of event.', readOnly: true }),
    ),
    event_log_id: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: 'The event log ID', readOnly: true }),
    ),
    execution_date: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description:
            'When the event was dispatched for an object having execution_date, the value of this field.\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    extra: t.ReadonlyOptional(
      t.Union([
        t.String({
          description:
            'Other information that was not included in the other fields, e.g. the complete CLI command.\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    owner: t.ReadonlyOptional(
      t.String({ description: 'Name of the user who triggered these events a.', readOnly: true }),
    ),
    task_id: t.ReadonlyOptional(
      t.Union([t.String({ description: 'The DAG ID', readOnly: true }), t.Null()]),
    ),
    when: t.ReadonlyOptional(
      t.Date({ description: 'The time when these events happened.', readOnly: true }),
    ),
  },
  { description: 'Log of user operations via CLI or Web UI.' },
)

export const EventLogCollectionSchema = t.Intersect(
  [t.Object({ event_logs: t.Optional(t.Array(EventLogSchema)) }), CollectionInfoSchema],
  {
    description:
      "Collection of event logs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export const ExtraLinkSchema = t.Object(
  {
    class_ref: t.Optional(ClassReferenceSchema),
    href: t.ReadonlyOptional(t.String({ readOnly: true })),
    name: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { description: 'Additional links containing additional information about the task.' },
)

export const ExtraLinkCollectionSchema = t.Object(
  { extra_links: t.Optional(t.Array(ExtraLinkSchema)) },
  { description: 'The collection of extra links.' },
)

export const HealthStatusSchema = t.UnionEnum(['healthy', 'unhealthy'], {
  description: 'Health status',
  default: undefined,
})

export const MetadatabaseStatusSchema = t.Object(
  { status: t.Optional(HealthStatusSchema) },
  { description: 'The status of the metadatabase.' },
)

export const SchedulerStatusSchema = t.Object(
  {
    latest_scheduler_heartbeat: t.ReadonlyOptional(
      t.Union([
        t.String({ description: 'The time the scheduler last do a heartbeat.', readOnly: true }),
        t.Null(),
      ]),
    ),
    status: t.Optional(HealthStatusSchema),
  },
  { description: 'The status and the latest scheduler heartbeat.' },
)

export const HealthInfoSchema = t.Object(
  {
    metadatabase: t.Optional(MetadatabaseStatusSchema),
    scheduler: t.Optional(SchedulerStatusSchema),
  },
  { description: 'Instance status information.' },
)

export const ImportErrorSchema = t.Object({
  filename: t.ReadonlyOptional(t.String({ description: 'The filename', readOnly: true })),
  import_error_id: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, description: 'The import error ID.', readOnly: true }),
  ),
  stack_trace: t.ReadonlyOptional(
    t.String({ description: 'The full stackstrace..', readOnly: true }),
  ),
  timestamp: t.ReadonlyOptional(
    t.String({ description: 'The time when this error was created.', readOnly: true }),
  ),
})

export const ImportErrorCollectionSchema = t.Intersect(
  [t.Object({ import_errors: t.Optional(t.Array(ImportErrorSchema)) }), CollectionInfoSchema],
  {
    description:
      "Collection of import errors.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export const JobSchema = t.Object({
  dag_id: t.Optional(t.Union([t.String(), t.Null()])),
  end_date: t.Optional(t.Union([t.String(), t.Null()])),
  executor_class: t.Optional(t.Union([t.String(), t.Null()])),
  hostname: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  job_type: t.Optional(t.Union([t.String(), t.Null()])),
  latest_heartbeat: t.Optional(t.Union([t.String(), t.Null()])),
  start_date: t.Optional(t.Union([t.String(), t.Null()])),
  state: t.Optional(t.Union([t.String(), t.Null()])),
  unixname: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ListDagRunsFormSchema = t.Object({
  dag_ids: t.Optional(
    t.Array(t.String(), {
      description:
        'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
  end_date_gte: t.Optional(
    t.Date({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with end_date_lte parameter to receive only the selected period.\n',
    }),
  ),
  end_date_lte: t.Optional(
    t.Date({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with end_date_gte parameter to receive only the selected period.\n',
    }),
  ),
  execution_date_gte: t.Optional(
    t.Date({
      description:
        'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte key to receive only the selected period.\n',
    }),
  ),
  execution_date_lte: t.Optional(
    t.Date({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte key to receive only the selected period.\n',
    }),
  ),
  order_by: t.Optional(
    t.String({
      description:
        'The name of the field to order the results by. Prefix a field name\nwith `-` to reverse the sort order.\n\n*New in version 2.1.0*\n',
    }),
  ),
  page_limit: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The numbers of items to return.',
      default: 100,
    }),
  ),
  page_offset: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The number of items to skip before starting to collect the result set.',
    }),
  ),
  start_date_gte: t.Optional(
    t.Date({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte key to receive only the selected period.\n',
    }),
  ),
  start_date_lte: t.Optional(
    t.Date({
      description:
        'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period\n',
    }),
  ),
  states: t.Optional(
    t.Array(t.String(), {
      description:
        'Return objects with specific states.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
})

export const TaskStateSchema = t.UnionEnum(
  [
    'success',
    'running',
    'failed',
    'upstream_failed',
    'skipped',
    'up_for_retry',
    'up_for_reschedule',
    'queued',
    'none',
    'scheduled',
    'deferred',
    'removed',
    'restarting',
  ],
  {
    description:
      "Task state.\n\n*Changed in version 2.0.2*&#58; 'removed' is added as a possible value.\n\n*Changed in version 2.2.0*&#58; 'deferred' is added as a possible value.\n\n*Changed in version 2.4.0*&#58; 'sensing' state has been removed.\n*Changed in version 2.4.2*&#58; 'restarting' is added as a possible value\n",
    default: undefined,
  },
)

export const ListTaskInstanceFormSchema = t.Object({
  dag_ids: t.Optional(
    t.Array(t.String(), {
      description:
        'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
  duration_gte: t.Optional(
    t.Number({
      description:
        'Returns objects greater than or equal to the specified values.\n\nThis can be combined with duration_lte parameter to receive only the selected period.\n',
    }),
  ),
  duration_lte: t.Optional(
    t.Number({
      description:
        'Returns objects less than or equal to the specified values.\n\nThis can be combined with duration_gte parameter to receive only the selected range.\n',
    }),
  ),
  end_date_gte: t.Optional(
    t.Date({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
    }),
  ),
  end_date_lte: t.Optional(
    t.Date({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
    }),
  ),
  execution_date_gte: t.Optional(
    t.Date({
      description:
        'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte parameter to receive only the selected period.\n',
    }),
  ),
  execution_date_lte: t.Optional(
    t.Date({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte parameter to receive only the selected period.\n',
    }),
  ),
  pool: t.Optional(
    t.Array(t.String(), {
      description: 'The value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
  queue: t.Optional(
    t.Array(t.String(), {
      description: 'The value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
  start_date_gte: t.Optional(
    t.Date({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
    }),
  ),
  start_date_lte: t.Optional(
    t.Date({
      description:
        'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
    }),
  ),
  state: t.Optional(
    t.Array(TaskStateSchema, {
      description: 'The value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
})

export const PluginCollectionItemSchema = t.Object(
  {
    appbuilder_menu_items: t.Optional(
      t.Array(t.Union([t.Object({}), t.Null()]), {
        description: 'The Flask Appbuilder menu items',
      }),
    ),
    appbuilder_views: t.Optional(
      t.Array(t.Union([t.Object({}), t.Null()]), { description: 'The appuilder views' }),
    ),
    executors: t.Optional(
      t.Array(t.Union([t.String(), t.Null()]), { description: 'The plugin executors' }),
    ),
    flask_blueprints: t.Optional(
      t.Array(t.Union([t.Object({}), t.Null()]), { description: 'The flask blueprints' }),
    ),
    global_operator_extra_links: t.Optional(
      t.Array(t.Union([t.Object({}), t.Null()]), {
        description: 'The global operator extra links',
      }),
    ),
    hooks: t.Optional(
      t.Array(t.Union([t.String(), t.Null()]), { description: 'The plugin hooks' }),
    ),
    macros: t.Optional(
      t.Array(t.Union([t.Object({}), t.Null()]), { description: 'The plugin macros' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the plugin' })),
    operator_extra_links: t.Optional(
      t.Array(t.Union([t.Object({}), t.Null()]), { description: 'Operator extra links' }),
    ),
    source: t.Optional(t.Union([t.String({ description: 'The plugin source' }), t.Null()])),
  },
  { description: 'A plugin Item.\n\n*New in version 2.1.0*\n' },
)

export const PluginCollectionSchema = t.Intersect(
  [t.Object({ plugins: t.Optional(t.Array(PluginCollectionItemSchema)) }), CollectionInfoSchema],
  { description: 'A collection of plugin.\n\n*New in version 2.1.0*\n' },
)

export const PoolSchema = t.Object(
  {
    description: t.Optional(
      t.Union([
        t.String({ description: 'The description of the pool.\n\n*New in version 2.3.0*\n' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ description: 'The name of pool.' })),
    occupied_slots: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of slots used by running/queued tasks at the moment.',
        readOnly: true,
      }),
    ),
    open_slots: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of free slots at the moment.',
        readOnly: true,
      }),
    ),
    queued_slots: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of slots used by queued tasks at the moment.',
        readOnly: true,
      }),
    ),
    slots: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
      }),
    ),
    used_slots: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of slots used by running tasks at the moment.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The pool' },
)

export const PoolCollectionSchema = t.Intersect(
  [t.Object({ pools: t.Optional(t.Array(PoolSchema)) }), CollectionInfoSchema],
  {
    description:
      "Collection of pools.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export const ProviderSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the provider.' })),
    package_name: t.Optional(t.String({ description: 'The package name of the provider.' })),
    version: t.Optional(t.String({ description: 'The version of the provider.' })),
  },
  { description: 'The provider\n\n*New in version 2.1.0*\n' },
)

export const ProviderCollectionSchema = t.Object(
  { providers: t.Optional(t.Array(ProviderSchema)) },
  { description: 'Collection of providers.\n\n*New in version 2.1.0*\n' },
)

export const RoleSchema = t.Object(
  {
    actions: t.Optional(t.Array(ActionResourceSchema)),
    name: t.Optional(
      t.String({
        minLength: 1,
        description:
          "The name of the role\n\n*Changed in version 2.3.0*&#58; A minimum character length requirement ('minLength') is added.\n",
      }),
    ),
  },
  { description: 'a role item.\n\n*New in version 2.1.0*\n' },
)

export const RoleCollectionSchema = t.Intersect(
  [t.Object({ roles: t.Optional(t.Array(RoleSchema)) }), CollectionInfoSchema],
  { description: 'A collection of roles.\n\n*New in version 2.1.0*\n' },
)

export const SLAMissSchema = t.Union([
  t.Object({
    dag_id: t.Optional(t.String({ description: 'The DAG ID.' })),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    email_sent: t.Optional(t.Boolean()),
    execution_date: t.Optional(t.String()),
    notification_sent: t.Optional(t.Boolean()),
    task_id: t.ReadonlyOptional(t.String({ description: 'The task ID.', readOnly: true })),
    timestamp: t.Optional(t.String()),
  }),
  t.Null(),
])

export const SetDagRunNoteSchema = t.Object({
  note: t.Optional(t.String({ description: 'Custom notes left by users for this Dag Run.' })),
})

export const SetTaskInstanceNoteSchema = t.Object({
  note: t.String({ description: 'The custom note to set for this Task Instance.' }),
})

export const TriggerRuleSchema = t.UnionEnum(
  [
    'all_success',
    'all_failed',
    'all_done',
    'one_success',
    'one_failed',
    'none_failed',
    'none_skipped',
    'none_failed_or_skipped',
    'none_failed_min_one_success',
    'dummy',
  ],
  {
    description:
      "Trigger rule.\n\n*Changed in version 2.2.0*&#58; 'none_failed_min_one_success' is added as a possible value.\n",
    default: undefined,
  },
)

export const WeightRuleSchema = t.UnionEnum(['downstream', 'upstream', 'absolute'], {
  description: 'Weight rule.',
  default: undefined,
})

export const TaskSchema = t.Object(
  {
    class_ref: t.Optional(ClassReferenceSchema),
    depends_on_past: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    downstream_task_ids: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
    end_date: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
    execution_timeout: t.Optional(TimeDeltaSchema),
    extra_links: t.ReadonlyOptional(
      t.Array(t.Object({ class_ref: t.Optional(ClassReferenceSchema) }), { readOnly: true }),
    ),
    is_mapped: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    owner: t.ReadonlyOptional(t.String({ readOnly: true })),
    pool: t.ReadonlyOptional(t.String({ readOnly: true })),
    pool_slots: t.ReadonlyOptional(t.Number({ readOnly: true })),
    priority_weight: t.ReadonlyOptional(t.Number({ readOnly: true })),
    queue: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    retries: t.ReadonlyOptional(t.Number({ readOnly: true })),
    retry_delay: t.Optional(TimeDeltaSchema),
    retry_exponential_backoff: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    start_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
    sub_dag: t.Optional(DAGSchema),
    task_id: t.ReadonlyOptional(t.String({ readOnly: true })),
    template_fields: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
    trigger_rule: t.Optional(TriggerRuleSchema),
    ui_color: t.Optional(ColorSchema),
    ui_fgcolor: t.Optional(ColorSchema),
    wait_for_downstream: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    weight_rule: t.Optional(WeightRuleSchema),
  },
  {
    description:
      'For details see:\n[airflow.models.BaseOperator](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.BaseOperator)\n',
  },
)

export const TaskCollectionSchema = t.Object(
  { tasks: t.Optional(t.Array(TaskSchema)) },
  { description: 'Collection of tasks.' },
)

export const TriggerSchema = t.Object({
  classpath: t.Optional(t.String()),
  created_date: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  kwargs: t.Optional(t.String()),
  triggerer_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const TaskInstanceSchema = t.Object({
  dag_id: t.Optional(t.String()),
  dag_run_id: t.Optional(
    t.String({ description: 'The DagRun ID for this task instance\n\n*New in version 2.3.0*\n' }),
  ),
  duration: t.Optional(t.Union([t.Number(), t.Null()])),
  end_date: t.Optional(t.Union([t.String(), t.Null()])),
  execution_date: t.Optional(t.String()),
  executor_config: t.Optional(t.String()),
  hostname: t.Optional(t.String()),
  map_index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  max_tries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  note: t.Optional(
    t.Union([
      t.String({
        description:
          'Contains manually entered notes by the user about the TaskInstance.\n\n*New in version 2.5.0*\n',
      }),
      t.Null(),
    ]),
  ),
  operator: t.Optional(
    t.Union([
      t.String({ description: '*Changed in version 2.1.1*&#58; Field becomes nullable.\n' }),
      t.Null(),
    ]),
  ),
  pid: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  pool: t.Optional(t.String()),
  pool_slots: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  priority_weight: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  queue: t.Optional(t.Union([t.String(), t.Null()])),
  queued_when: t.Optional(t.Union([t.String(), t.Null()])),
  rendered_fields: t.Optional(
    t.Object(
      {},
      { description: 'JSON object describing rendered fields.\n\n*New in version 2.3.0*\n' },
    ),
  ),
  sla_miss: t.Optional(SLAMissSchema),
  start_date: t.Optional(t.Union([t.String(), t.Null()])),
  state: t.Optional(TaskStateSchema),
  task_id: t.Optional(t.String()),
  trigger: t.Optional(TriggerSchema),
  triggerer_job: t.Optional(JobSchema),
  try_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  unixname: t.Optional(t.String()),
})

export const TaskInstanceCollectionSchema = t.Intersect(
  [t.Object({ task_instances: t.Optional(t.Array(TaskInstanceSchema)) }), CollectionInfoSchema],
  {
    description:
      "Collection of task instances.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export const TaskInstanceReferenceSchema = t.Object({
  dag_id: t.ReadonlyOptional(t.String({ description: 'The DAG ID.', readOnly: true })),
  dag_run_id: t.ReadonlyOptional(t.String({ description: 'The DAG run ID.', readOnly: true })),
  execution_date: t.ReadonlyOptional(t.String({ readOnly: true })),
  task_id: t.ReadonlyOptional(t.String({ description: 'The task ID.', readOnly: true })),
})

export const TaskInstanceReferenceCollectionSchema = t.Object({
  task_instances: t.Optional(t.Array(TaskInstanceReferenceSchema)),
})

export const UpdateDagRunStateSchema = t.Object(
  {
    state: t.Optional(
      t.UnionEnum(['success', 'failed', 'queued'], {
        description: 'The state to set this DagRun',
        default: undefined,
      }),
    ),
  },
  { description: 'Modify the state of a DAG run.\n\n*New in version 2.2.0*\n' },
)

export const UpdateTaskInstanceSchema = t.Object({
  dry_run: t.Optional(
    t.Boolean({
      description:
        "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
      default: false,
    }),
  ),
  new_state: t.Optional(
    t.UnionEnum(['success', 'failed'], { description: 'Expected new state.', default: undefined }),
  ),
})

export const UpdateTaskInstancesStateSchema = t.Object({
  dag_run_id: t.Optional(
    t.String({
      description:
        "The task instance's DAG run ID. Either set this or execution_date but not both.\n\n*New in version 2.3.0*\n",
    }),
  ),
  dry_run: t.Optional(
    t.Boolean({
      description:
        "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be affected, but won't be modified in any way.\n",
      default: true,
    }),
  ),
  execution_date: t.Optional(
    t.String({ description: 'The execution date. Either set this or dag_run_id but not both.' }),
  ),
  include_downstream: t.Optional(
    t.Boolean({ description: 'If set to true, downstream tasks are also affected.' }),
  ),
  include_future: t.Optional(
    t.Boolean({ description: 'If set to True, also tasks from future DAG Runs are affected.' }),
  ),
  include_past: t.Optional(
    t.Boolean({ description: 'If set to True, also tasks from past DAG Runs are affected.' }),
  ),
  include_upstream: t.Optional(
    t.Boolean({ description: 'If set to true, upstream tasks are also affected.' }),
  ),
  new_state: t.Optional(
    t.UnionEnum(['success', 'failed'], { description: 'Expected new state.', default: undefined }),
  ),
  task_id: t.Optional(t.String({ description: 'The task ID.' })),
})

export const UserCollectionItemSchema = t.Object(
  {
    active: t.ReadonlyOptional(
      t.Union([t.Boolean({ description: 'Whether the user is active', readOnly: true }), t.Null()]),
    ),
    changed_on: t.ReadonlyOptional(
      t.Union([t.String({ description: 'The date user was changed', readOnly: true }), t.Null()]),
    ),
    created_on: t.ReadonlyOptional(
      t.Union([t.String({ description: 'The date user was created', readOnly: true }), t.Null()]),
    ),
    email: t.Optional(
      t.String({
        minLength: 1,
        description:
          "The user's email.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
      }),
    ),
    failed_login_count: t.ReadonlyOptional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of times the login failed',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    first_name: t.Optional(
      t.String({
        description:
          "The user's first name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
      }),
    ),
    last_login: t.ReadonlyOptional(
      t.Union([t.String({ description: 'The last user login', readOnly: true }), t.Null()]),
    ),
    last_name: t.Optional(
      t.String({
        description:
          "The user's last name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
      }),
    ),
    login_count: t.ReadonlyOptional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'The login count', readOnly: true }),
        t.Null(),
      ]),
    ),
    roles: t.Optional(
      t.Array(t.Union([t.Object({ name: t.Optional(t.String()) }), t.Null()]), {
        description:
          'User roles.\n\n*Changed in version 2.2.0*&#58; Field is no longer read-only.\n',
      }),
    ),
    username: t.Optional(
      t.String({
        minLength: 1,
        description:
          "The username.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
      }),
    ),
  },
  { description: 'A user object.\n\n*New in version 2.1.0*\n' },
)

export const UserSchema = t.Intersect(
  [UserCollectionItemSchema, t.Object({ password: t.Optional(t.String({ writeOnly: true })) })],
  { description: 'A user object with sensitive data.\n\n*New in version 2.1.0*\n' },
)

export const UserCollectionSchema = t.Intersect(
  [t.Object({ users: t.Optional(t.Array(UserCollectionItemSchema)) }), CollectionInfoSchema],
  { description: 'Collection of users.\n\n*New in version 2.1.0*\n' },
)

export const VariableCollectionItemSchema = t.Object(
  {
    description: t.Optional(
      t.Union([
        t.String({ description: 'The description of the variable.\n\n*New in version 2.4.0*\n' }),
        t.Null(),
      ]),
    ),
    key: t.Optional(t.String()),
  },
  {
    description:
      'XCom entry collection item.\nThe value field are only available when retrieving a single object due to the sensitivity of this data.',
  },
)

export const VariableSchema = t.Intersect(
  [VariableCollectionItemSchema, t.Object({ value: t.Optional(t.String()) })],
  { description: 'Full representation of Variable' },
)

export const VariableCollectionSchema = t.Intersect(
  [
    t.Object({ variables: t.Optional(t.Array(VariableCollectionItemSchema)) }),
    CollectionInfoSchema,
  ],
  {
    description:
      "Collection of variables.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)

export const VersionInfoSchema = t.Object(
  {
    git_version: t.Optional(
      t.Union([t.String({ description: 'The git version (including git commit hash)' }), t.Null()]),
    ),
    version: t.Optional(t.String({ description: 'The version of Airflow' })),
  },
  { description: 'Version information.' },
)

export const XComCollectionItemSchema = t.Object(
  {
    dag_id: t.Optional(t.String()),
    execution_date: t.Optional(t.String()),
    key: t.Optional(t.String()),
    task_id: t.Optional(t.String()),
    timestamp: t.Optional(t.String()),
  },
  {
    description:
      'XCom entry collection item.\n\nThe value field is only available when reading a single object due to the size of the value.\n',
  },
)

export const XComSchema = t.Intersect(
  [
    XComCollectionItemSchema,
    t.Object({ value: t.Optional(t.String({ description: 'The value' })) }),
  ],
  { description: 'Full representations of XCom entry.' },
)

export const XComCollectionSchema = t.Intersect(
  [t.Object({ xcom_entries: t.Optional(t.Array(XComCollectionItemSchema)) }), CollectionInfoSchema],
  {
    description:
      "Collection of XCom entries.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  },
)
