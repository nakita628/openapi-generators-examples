import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActionSchema = type({
  'name?': type('string').describe('The name of the permission "action"'),
}).describe('An action Item.\n\n*New in version 2.1.0*\n')

export type Action = typeof ActionSchema.infer

export const CollectionInfoSchema = type({
  'total_entries?': type('number.integer').describe('Count of objects in the current result set.'),
}).describe('Metadata about collection.')

export type CollectionInfo = typeof CollectionInfoSchema.infer

export const ActionCollectionSchema = type(type({ 'actions?': type(ActionSchema).array() }))
  .and(CollectionInfoSchema)
  .describe('A collection of actions.\n\n*New in version 2.1.0*\n')

export type ActionCollection = typeof ActionCollectionSchema.infer

export const ResourceSchema = type({
  'name?': type('string').describe('The name of the resource'),
}).describe('A resource on which permissions are granted.\n\n*New in version 2.1.0*\n')

export type Resource = typeof ResourceSchema.infer

export const ActionResourceSchema = type({
  'action?': ActionSchema.describe('The permission action'),
  'resource?': ResourceSchema.describe('The permission resource'),
}).describe('The Action-Resource item.\n\n*New in version 2.1.0*\n')

export type ActionResource = typeof ActionResourceSchema.infer

export const DagStateSchema = type("'queued' | 'running' | 'success' | 'failed'").describe(
  "DAG State.\n\n*Changed in version 2.1.3*&#58; 'queued' is added as a possible value.\n",
)

export type DagState = typeof DagStateSchema.infer

export const BasicDAGRunSchema = type({
  'dag_id?': 'string',
  'data_interval_end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'data_interval_start?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logical_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
  ),
  'run_id?': type('string').describe('Run ID.\n'),
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
    ),
  'state?': DagStateSchema,
})

export type BasicDAGRun = typeof BasicDAGRunSchema.infer

export const ClassReferenceSchema = type({
  'class_name?': 'string',
  'module_path?': 'string',
}).describe('Class reference')

export type ClassReference = typeof ClassReferenceSchema.infer

export const ClearDagRunSchema = type({
  'dry_run?': type('boolean').describe(
    "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
  ),
})

export type ClearDagRun = typeof ClearDagRunSchema.infer

export const ClearTaskInstancesSchema = type({
  'dag_run_id?': type('string | null').describe('The DagRun ID for this task instance'),
  'dry_run?': type('boolean').describe(
    "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
  ),
  'end_date?': type('string').describe('The maximum execution date to clear.'),
  'include_downstream?': type('boolean').describe(
    'If set to true, downstream tasks are also affected.',
  ),
  'include_future?': type('boolean').describe(
    'If set to True, also tasks from future DAG Runs are affected.',
  ),
  'include_parentdag?': type('boolean').describe('Clear tasks in the parent dag of the subdag.'),
  'include_past?': type('boolean').describe(
    'If set to True, also tasks from past DAG Runs are affected.',
  ),
  'include_subdags?': type('boolean').describe(
    'Clear tasks in subdags and clear external tasks indicated by ExternalTaskMarker.',
  ),
  'include_upstream?': type('boolean').describe(
    'If set to true, upstream tasks are also affected.',
  ),
  'only_failed?': type('boolean').describe('Only clear failed tasks.'),
  'only_running?': type('boolean').describe('Only clear running tasks.'),
  'reset_dag_runs?': type('boolean').describe('Set state of DAG runs to RUNNING.'),
  'start_date?': type('string').describe('The minimum execution date to clear.'),
  'task_ids?': type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('A list of task ids to clear.\n\n*New in version 2.1.0*\n'),
})

export type ClearTaskInstances = typeof ClearTaskInstancesSchema.infer

export const ColorSchema = type('string')
  .and(/^#[a-fA-F0-9]{3,6}$/)
  .describe('Color in hexadecimal notation.')

export type Color = typeof ColorSchema.infer

export const ConfigOptionSchema = type({ 'key?': 'string', 'value?': 'string' }).describe(
  'The option of configuration.',
)

export type ConfigOption = typeof ConfigOptionSchema.infer

export const ConfigSectionSchema = type({
  'name?': 'string',
  'options?': type(ConfigOptionSchema).array(),
}).describe('The section of configuration.')

export type ConfigSection = typeof ConfigSectionSchema.infer

export const ConfigSchema = type({ 'sections?': type(ConfigSectionSchema).array() }).describe(
  'The configuration.',
)

export type Config = typeof ConfigSchema.infer

export const ConnectionCollectionItemSchema = type({
  'conn_type?': type('string').describe('The connection type.'),
  'connection_id?': type('string').describe('The connection ID.'),
  'description?': type('string | null').describe('The description of the connection.'),
  'host?': type('string | null').describe('Host of the connection.'),
  'login?': type('string | null').describe('Login of the connection.'),
  'port?': type('number.integer | null').describe('Port of the connection.'),
  'schema?': type('string | null').describe('Schema of the connection.'),
}).describe(
  'Connection collection item.\nThe password and extra fields are only available when retrieving a single object due to the sensitivity of this data.\n',
)

export type ConnectionCollectionItem = typeof ConnectionCollectionItemSchema.infer

export const ConnectionSchema = type(ConnectionCollectionItemSchema)
  .and(
    type({
      'extra?': type('string | null').describe(
        'Other values that cannot be put into another field, e.g. RSA keys.',
      ),
      'password?': type('string').describe('Password of the connection.'),
    }),
  )
  .describe('Full representation of the connection.')

export type Connection = typeof ConnectionSchema.infer

export const ConnectionCollectionSchema = type(
  type({ 'connections?': type(ConnectionCollectionItemSchema).array() }),
)
  .and(CollectionInfoSchema)
  .describe(
    "Collection of connections.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  )

export type ConnectionCollection = typeof ConnectionCollectionSchema.infer

export const ConnectionTestSchema = type({
  'message?': type('string').describe('The success or failure message of the request.'),
  'status?': type('boolean').describe('The status of the request.'),
}).describe('Connection test results.\n\n*New in version 2.2.0*\n')

export type ConnectionTest = typeof ConnectionTestSchema.infer

export const CronExpressionSchema = type(type({ __type: 'string', value: 'string' }))
  .or('null')
  .describe('Cron expression')

export type CronExpression = typeof CronExpressionSchema.infer

export const TimeDeltaSchema = type({
  __type: 'string',
  days: 'number.integer',
  microseconds: 'number.integer',
  seconds: 'number.integer',
}).describe('Time delta')

export type TimeDelta = typeof TimeDeltaSchema.infer

export const RelativeDeltaSchema = type({
  __type: 'string',
  day: 'number.integer',
  days: 'number.integer',
  hour: 'number.integer',
  hours: 'number.integer',
  leapdays: 'number.integer',
  microsecond: 'number.integer',
  microseconds: 'number.integer',
  minute: 'number.integer',
  minutes: 'number.integer',
  month: 'number.integer',
  months: 'number.integer',
  second: 'number.integer',
  seconds: 'number.integer',
  year: 'number.integer',
  years: 'number.integer',
}).describe('Relative delta')

export type RelativeDelta = typeof RelativeDeltaSchema.infer

export const ScheduleIntervalSchema = type(
  type(type(TimeDeltaSchema).or(RelativeDeltaSchema)).or(CronExpressionSchema),
)
  .or('null')
  .describe(
    "Schedule interval. Defines how often DAG runs, this object gets added to your latest task instance's\nexecution_date to figure out the next schedule.\n",
  )

export type ScheduleInterval = typeof ScheduleIntervalSchema.infer

export const TagSchema = type({ 'name?': 'string' }).describe('Tag')

export type Tag = typeof TagSchema.infer

export const DAGSchema = type({
  'dag_id?': type('string').describe('The ID of the DAG.'),
  'default_view?': type('string | null').describe(
    'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
  ),
  'description?': type('string | null').describe(
    'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
  ),
  'file_token?': type('string').describe(
    'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
  ),
  'fileloc?': type('string').describe('The absolute path to the file.'),
  'has_import_errors?': type('boolean | null').describe(
    'Whether the DAG has import errors\n\n*New in version 2.3.0*\n',
  ),
  'has_task_concurrency_limits?': type('boolean | null').describe(
    'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
  ),
  'is_active?': type('boolean | null').describe(
    'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
  ),
  'is_paused?': type('boolean | null').describe('Whether the DAG is paused.'),
  'is_subdag?': type('boolean').describe('Whether the DAG is SubDAG.'),
  'last_expired?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
    ),
  'last_parsed_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The last time the DAG was parsed.\n\n*New in version 2.3.0*\n'),
  'last_pickled?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The last time the DAG was pickled.\n\n*New in version 2.3.0*\n'),
  'max_active_runs?': type('number.integer | null').describe(
    'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
  ),
  'max_active_tasks?': type('number.integer | null').describe(
    'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
  ),
  'next_dagrun?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The logical date of the next dag run.\n\n*New in version 2.3.0*\n'),
  'next_dagrun_create_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
    ),
  'next_dagrun_data_interval_end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n'),
  'next_dagrun_data_interval_start?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n'),
  'owners?': 'string[]',
  'pickle_id?': type('string | null').describe(
    'Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n',
  ),
  'root_dag_id?': type('string | null').describe(
    'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
  ),
  'schedule_interval?': ScheduleIntervalSchema,
  'scheduler_lock?': type('boolean | null').describe(
    'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
  ),
  'tags?': type(type(TagSchema).array()).or('null').describe('List of tags.'),
  'timetable_description?': type('string | null').describe(
    'Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n',
  ),
}).describe('DAG')

export type DAG = typeof DAGSchema.infer

export const DAGCollectionSchema = type(type({ 'dags?': type(DAGSchema).array() }))
  .and(CollectionInfoSchema)
  .describe(
    "Collection of DAGs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  )

export type DAGCollection = typeof DAGCollectionSchema.infer

export const TimezoneSchema = type('string')

export type Timezone = typeof TimezoneSchema.infer

export const DAGDetailSchema = type(DAGSchema)
  .and(
    type({
      'catchup?': 'boolean',
      'concurrency?': 'number',
      'dag_run_timeout?': type(TimeDeltaSchema).or('null'),
      'default_view?': 'string',
      'doc_md?': 'string | null',
      'end_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe("The DAG's end date.\n\n*New in version 2.3.0*.\n"),
      'is_paused_upon_creation?': type('boolean | null').describe(
        'Whether the DAG is paused upon creation.\n\n*New in version 2.3.0*\n',
      ),
      'last_parsed?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The last time the DAG was parsed.\n\n*New in version 2.3.0*\n'),
      'orientation?': 'string',
      'params?': type({}).describe('User-specified DAG params.\n\n*New in version 2.0.1*\n'),
      'render_template_as_native_obj?': type('boolean | null').describe(
        'Whether to render templates as native Python objects.\n\n*New in version 2.3.0*\n',
      ),
      'start_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          "The DAG's start date.\n\n*Changed in version 2.0.1*&#58; Field becomes nullable.\n",
        ),
      'template_search_path?': type('string[] | null').describe(
        'The template search path.\n\n*New in version 2.3.0*\n',
      ),
      'timezone?': TimezoneSchema,
    }),
  )
  .describe(
    'DAG details.\n\nFor details see:\n[airflow.models.DAG](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.DAG)\n',
  )

export type DAGDetail = typeof DAGDetailSchema.infer

export const DAGRunSchema = type({
  'conf?': type({}).describe(
    'JSON object describing additional configuration parameters.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n',
  ),
  'dag_id?': 'string',
  'dag_run_id?': type('string | null').describe(
    'Run ID.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nIf not provided, a value will be generated based on execution_date.\n\nIf the specified dag_run_id is in use, the creation request fails with an ALREADY_EXISTS error.\n\nThis together with DAG_ID are a unique key.\n',
  ),
  'data_interval_end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'data_interval_start?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'execution_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The execution date. This is the same as logical_date, kept for backwards compatibility.\nIf both this field and logical_date are provided but with different values, the request\nwill fail with an BAD_REQUEST error.\n\n*Changed in version 2.2.0*&#58; Field becomes nullable.\n\n*Deprecated since version 2.2.0*&#58; Use 'logical_date' instead.\n",
    ),
  'external_trigger?': 'boolean',
  'last_scheduling_decision?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logical_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
    ),
  'note?': type('string | null').describe(
    'Contains manually entered notes by the user about the DagRun.\n\n*New in version 2.5.0*\n',
  ),
  'run_type?': "'backfill' | 'manual' | 'scheduled' | 'dataset_triggered'",
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
    ),
  'state?': DagStateSchema,
})

export type DAGRun = typeof DAGRunSchema.infer

export const DAGRunCollectionSchema = type(type({ 'dag_runs?': type(DAGRunSchema).array() }))
  .and(CollectionInfoSchema)
  .describe(
    "Collection of DAG runs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  )

export type DAGRunCollection = typeof DAGRunCollectionSchema.infer

export const DagScheduleDatasetReferenceSchema = type({
  'created_at?': type('string').describe('The dataset reference creation time'),
  'dag_id?': type('string | null').describe('The DAG ID that depends on the dataset.'),
  'updated_at?': type('string').describe('The dataset reference update time'),
}).describe('A datasets reference to a downstream DAG.\n\n*New in version 2.4.0*\n')

export type DagScheduleDatasetReference = typeof DagScheduleDatasetReferenceSchema.infer

export const DagWarningSchema = type({
  'dag_id?': type('string').describe('The dag_id.'),
  'message?': type('string').describe('The message for the dag warning.'),
  'timestamp?': type('string').describe('The time when this warning was logged.'),
  'warning_type?': type('string').describe('The warning type for the dag warning.'),
})

export type DagWarning = typeof DagWarningSchema.infer

export const DagWarningCollectionSchema = type(
  type({ 'import_errors?': type(DagWarningSchema).array() }),
)
  .and(CollectionInfoSchema)
  .describe('Collection of DAG warnings.\n')

export type DagWarningCollection = typeof DagWarningCollectionSchema.infer

export const TaskOutletDatasetReferenceSchema = type({
  'created_at?': type('string').describe('The dataset creation time'),
  'dag_id?': type('string | null').describe('The DAG ID that updates the dataset.'),
  'task_id?': type('string | null').describe('The task ID that updates the dataset.'),
  'updated_at?': type('string').describe('The dataset update time'),
}).describe('A datasets reference to an upstream task.\n\n*New in version 2.4.0*\n')

export type TaskOutletDatasetReference = typeof TaskOutletDatasetReferenceSchema.infer

export const DatasetSchema = type({
  'consuming_dags?': type(DagScheduleDatasetReferenceSchema).array(),
  'created_at?': type('string').describe('The dataset creation time'),
  'extra?': type(type({})).or('null').describe('The dataset extra'),
  'id?': type('number.integer').describe('The dataset id'),
  'producing_tasks?': type(TaskOutletDatasetReferenceSchema).array(),
  'updated_at?': type('string').describe('The dataset update time'),
  'uri?': type('string').describe('The dataset uri'),
}).describe('A dataset item.\n\n*New in version 2.4.0*\n')

export type Dataset = typeof DatasetSchema.infer

export const DatasetCollectionSchema = type(type({ 'datasets?': type(DatasetSchema).array() }))
  .and(CollectionInfoSchema)
  .describe('A collection of datasets.\n\n*New in version 2.4.0*\n')

export type DatasetCollection = typeof DatasetCollectionSchema.infer

export const DatasetEventSchema = type({
  'created_dagruns?': type(BasicDAGRunSchema).array(),
  'dataset_id?': type('number.integer').describe('The dataset id'),
  'dataset_uri?': type('string').describe('The URI of the dataset'),
  'extra?': type(type({})).or('null').describe('The dataset event extra'),
  'source_dag_id?': type('string | null').describe('The DAG ID that updated the dataset.'),
  'source_map_index?': type('number.integer | null').describe(
    'The task map index that updated the dataset.',
  ),
  'source_run_id?': type('string | null').describe('The DAG run ID that updated the dataset.'),
  'source_task_id?': type('string | null').describe('The task ID that updated the dataset.'),
  'timestamp?': type('string').describe('The dataset event creation time'),
}).describe('A dataset event.\n\n*New in version 2.4.0*\n')

export type DatasetEvent = typeof DatasetEventSchema.infer

export const DatasetEventCollectionSchema = type(
  type({ 'dataset_events?': type(DatasetEventSchema).array() }),
)
  .and(CollectionInfoSchema)
  .describe('A collection of dataset events.\n\n*New in version 2.4.0*\n')

export type DatasetEventCollection = typeof DatasetEventCollectionSchema.infer

export const ErrorSchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'instance?': type('string').describe(
    'A URI reference that identifies the specific occurrence of the problem. It may or may\nnot yield further information if dereferenced.\n',
  ),
  status: type('number').describe(
    'The HTTP status code generated by the API server for this occurrence of the problem.',
  ),
  title: type('string').describe('A short, human-readable summary of the problem type.'),
  type: type('string').describe(
    'A URI reference [RFC3986] that identifies the problem type. This specification\nencourages that, when dereferenced, it provide human-readable documentation for\nthe problem type.\n',
  ),
}).describe('[RFC7807](https://tools.ietf.org/html/rfc7807) compliant response.\n')

export type Error = typeof ErrorSchema.infer

export const EventLogSchema = type({
  'dag_id?': type('string | null').describe('The DAG ID'),
  'event?': type('string').describe('A key describing the type of event.'),
  'event_log_id?': type('number.integer').describe('The event log ID'),
  'execution_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the event was dispatched for an object having execution_date, the value of this field.\n',
    ),
  'extra?': type('string | null').describe(
    'Other information that was not included in the other fields, e.g. the complete CLI command.\n',
  ),
  'owner?': type('string').describe('Name of the user who triggered these events a.'),
  'task_id?': type('string | null').describe('The DAG ID'),
  'when?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when these events happened.'),
}).describe('Log of user operations via CLI or Web UI.')

export type EventLog = typeof EventLogSchema.infer

export const EventLogCollectionSchema = type(type({ 'event_logs?': type(EventLogSchema).array() }))
  .and(CollectionInfoSchema)
  .describe(
    "Collection of event logs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  )

export type EventLogCollection = typeof EventLogCollectionSchema.infer

export const ExtraLinkSchema = type({
  'class_ref?': ClassReferenceSchema,
  'href?': 'string',
  'name?': 'string',
}).describe('Additional links containing additional information about the task.')

export type ExtraLink = typeof ExtraLinkSchema.infer

export const ExtraLinkCollectionSchema = type({
  'extra_links?': type(ExtraLinkSchema).array(),
}).describe('The collection of extra links.')

export type ExtraLinkCollection = typeof ExtraLinkCollectionSchema.infer

export const HealthStatusSchema = type("'healthy' | 'unhealthy'").describe('Health status')

export type HealthStatus = typeof HealthStatusSchema.infer

export const MetadatabaseStatusSchema = type({ 'status?': HealthStatusSchema }).describe(
  'The status of the metadatabase.',
)

export type MetadatabaseStatus = typeof MetadatabaseStatusSchema.infer

export const SchedulerStatusSchema = type({
  'latest_scheduler_heartbeat?': type('string | null').describe(
    'The time the scheduler last do a heartbeat.',
  ),
  'status?': HealthStatusSchema,
}).describe('The status and the latest scheduler heartbeat.')

export type SchedulerStatus = typeof SchedulerStatusSchema.infer

export const HealthInfoSchema = type({
  'metadatabase?': MetadatabaseStatusSchema,
  'scheduler?': SchedulerStatusSchema,
}).describe('Instance status information.')

export type HealthInfo = typeof HealthInfoSchema.infer

export const ImportErrorSchema = type({
  'filename?': type('string').describe('The filename'),
  'import_error_id?': type('number.integer').describe('The import error ID.'),
  'stack_trace?': type('string').describe('The full stackstrace..'),
  'timestamp?': type('string').describe('The time when this error was created.'),
})

export type ImportError = typeof ImportErrorSchema.infer

export const ImportErrorCollectionSchema = type(
  type({ 'import_errors?': type(ImportErrorSchema).array() }),
)
  .and(CollectionInfoSchema)
  .describe(
    "Collection of import errors.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  )

export type ImportErrorCollection = typeof ImportErrorCollectionSchema.infer

export const JobSchema = type({
  'dag_id?': 'string | null',
  'end_date?': 'string | null',
  'executor_class?': 'string | null',
  'hostname?': 'string | null',
  'id?': 'number.integer',
  'job_type?': 'string | null',
  'latest_heartbeat?': 'string | null',
  'start_date?': 'string | null',
  'state?': 'string | null',
  'unixname?': 'string | null',
})

export type Job = typeof JobSchema.infer

export const ListDagRunsFormSchema = type({
  'dag_ids?': type('string[]').describe(
    'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
  ),
  'end_date_gte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects greater or equal the specified date.\n\nThis can be combined with end_date_lte parameter to receive only the selected period.\n',
  ),
  'end_date_lte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects less than or equal to the specified date.\n\nThis can be combined with end_date_gte parameter to receive only the selected period.\n',
  ),
  'execution_date_gte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte key to receive only the selected period.\n',
  ),
  'execution_date_lte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte key to receive only the selected period.\n',
  ),
  'order_by?': type('string').describe(
    'The name of the field to order the results by. Prefix a field name\nwith `-` to reverse the sort order.\n\n*New in version 2.1.0*\n',
  ),
  'page_limit?': type('number.integer >= 1').describe('The numbers of items to return.'),
  'page_offset?': type('number.integer >= 0').describe(
    'The number of items to skip before starting to collect the result set.',
  ),
  'start_date_gte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte key to receive only the selected period.\n',
  ),
  'start_date_lte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period\n',
  ),
  'states?': type('string[]').describe(
    'Return objects with specific states.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
  ),
})

export type ListDagRunsForm = typeof ListDagRunsFormSchema.infer

export const TaskStateSchema = type(
  "'success' | 'running' | 'failed' | 'upstream_failed' | 'skipped' | 'up_for_retry' | 'up_for_reschedule' | 'queued' | 'none' | 'scheduled' | 'deferred' | 'removed' | 'restarting'",
).describe(
  "Task state.\n\n*Changed in version 2.0.2*&#58; 'removed' is added as a possible value.\n\n*Changed in version 2.2.0*&#58; 'deferred' is added as a possible value.\n\n*Changed in version 2.4.0*&#58; 'sensing' state has been removed.\n*Changed in version 2.4.2*&#58; 'restarting' is added as a possible value\n",
)

export type TaskState = typeof TaskStateSchema.infer

export const ListTaskInstanceFormSchema = type({
  'dag_ids?': type('string[]').describe(
    'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
  ),
  'duration_gte?': type('number').describe(
    'Returns objects greater than or equal to the specified values.\n\nThis can be combined with duration_lte parameter to receive only the selected period.\n',
  ),
  'duration_lte?': type('number').describe(
    'Returns objects less than or equal to the specified values.\n\nThis can be combined with duration_gte parameter to receive only the selected range.\n',
  ),
  'end_date_gte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
  ),
  'end_date_lte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects less than or equal to the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
  ),
  'execution_date_gte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte parameter to receive only the selected period.\n',
  ),
  'execution_date_lte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte parameter to receive only the selected period.\n',
  ),
  'pool?': type('string[]').describe(
    'The value can be repeated to retrieve multiple matching values (OR condition).',
  ),
  'queue?': type('string[]').describe(
    'The value can be repeated to retrieve multiple matching values (OR condition).',
  ),
  'start_date_gte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
  ),
  'start_date_lte?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
  ),
  'state?': type(TaskStateSchema)
    .array()
    .describe('The value can be repeated to retrieve multiple matching values (OR condition).'),
})

export type ListTaskInstanceForm = typeof ListTaskInstanceFormSchema.infer

export const PluginCollectionItemSchema = type({
  'appbuilder_menu_items?': type(type(type({})).or('null'))
    .array()
    .describe('The Flask Appbuilder menu items'),
  'appbuilder_views?': type(type(type({})).or('null'))
    .array()
    .describe('The appuilder views'),
  'executors?': type('string | null').array().describe('The plugin executors'),
  'flask_blueprints?': type(type(type({})).or('null'))
    .array()
    .describe('The flask blueprints'),
  'global_operator_extra_links?': type(type(type({})).or('null'))
    .array()
    .describe('The global operator extra links'),
  'hooks?': type('string | null').array().describe('The plugin hooks'),
  'macros?': type(type(type({})).or('null'))
    .array()
    .describe('The plugin macros'),
  'name?': type('string').describe('The name of the plugin'),
  'operator_extra_links?': type(type(type({})).or('null'))
    .array()
    .describe('Operator extra links'),
  'source?': type('string | null').describe('The plugin source'),
}).describe('A plugin Item.\n\n*New in version 2.1.0*\n')

export type PluginCollectionItem = typeof PluginCollectionItemSchema.infer

export const PluginCollectionSchema = type(
  type({ 'plugins?': type(PluginCollectionItemSchema).array() }),
)
  .and(CollectionInfoSchema)
  .describe('A collection of plugin.\n\n*New in version 2.1.0*\n')

export type PluginCollection = typeof PluginCollectionSchema.infer

export const PoolSchema = type({
  'description?': type('string | null').describe(
    'The description of the pool.\n\n*New in version 2.3.0*\n',
  ),
  'name?': type('string').describe('The name of pool.'),
  'occupied_slots?': type('number.integer').describe(
    'The number of slots used by running/queued tasks at the moment.',
  ),
  'open_slots?': type('number.integer').describe('The number of free slots at the moment.'),
  'queued_slots?': type('number.integer').describe(
    'The number of slots used by queued tasks at the moment.',
  ),
  'slots?': type('number.integer').describe(
    'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
  ),
  'used_slots?': type('number.integer').describe(
    'The number of slots used by running tasks at the moment.',
  ),
}).describe('The pool')

export type Pool = typeof PoolSchema.infer

export const PoolCollectionSchema = type(type({ 'pools?': type(PoolSchema).array() }))
  .and(CollectionInfoSchema)
  .describe(
    "Collection of pools.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  )

export type PoolCollection = typeof PoolCollectionSchema.infer

export const ProviderSchema = type({
  'description?': type('string').describe('The description of the provider.'),
  'package_name?': type('string').describe('The package name of the provider.'),
  'version?': type('string').describe('The version of the provider.'),
}).describe('The provider\n\n*New in version 2.1.0*\n')

export type Provider = typeof ProviderSchema.infer

export const ProviderCollectionSchema = type({
  'providers?': type(ProviderSchema).array(),
}).describe('Collection of providers.\n\n*New in version 2.1.0*\n')

export type ProviderCollection = typeof ProviderCollectionSchema.infer

export const RoleSchema = type({
  'actions?': type(ActionResourceSchema).array(),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "The name of the role\n\n*Changed in version 2.3.0*&#58; A minimum character length requirement ('minLength') is added.\n",
    ),
}).describe('a role item.\n\n*New in version 2.1.0*\n')

export type Role = typeof RoleSchema.infer

export const RoleCollectionSchema = type(type({ 'roles?': type(RoleSchema).array() }))
  .and(CollectionInfoSchema)
  .describe('A collection of roles.\n\n*New in version 2.1.0*\n')

export type RoleCollection = typeof RoleCollectionSchema.infer

export const SLAMissSchema = type(
  type({
    'dag_id?': type('string').describe('The DAG ID.'),
    'description?': 'string | null',
    'email_sent?': 'boolean',
    'execution_date?': 'string',
    'notification_sent?': 'boolean',
    'task_id?': type('string').describe('The task ID.'),
    'timestamp?': 'string',
  }),
).or('null')

export type SLAMiss = typeof SLAMissSchema.infer

export const SetDagRunNoteSchema = type({
  'note?': type('string').describe('Custom notes left by users for this Dag Run.'),
})

export type SetDagRunNote = typeof SetDagRunNoteSchema.infer

export const SetTaskInstanceNoteSchema = type({
  note: type('string').describe('The custom note to set for this Task Instance.'),
})

export type SetTaskInstanceNote = typeof SetTaskInstanceNoteSchema.infer

export const TriggerRuleSchema = type(
  "'all_success' | 'all_failed' | 'all_done' | 'one_success' | 'one_failed' | 'none_failed' | 'none_skipped' | 'none_failed_or_skipped' | 'none_failed_min_one_success' | 'dummy'",
).describe(
  "Trigger rule.\n\n*Changed in version 2.2.0*&#58; 'none_failed_min_one_success' is added as a possible value.\n",
)

export type TriggerRule = typeof TriggerRuleSchema.infer

export const WeightRuleSchema = type("'downstream' | 'upstream' | 'absolute'").describe(
  'Weight rule.',
)

export type WeightRule = typeof WeightRuleSchema.infer

export const TaskSchema = type({
  'class_ref?': ClassReferenceSchema,
  'depends_on_past?': 'boolean',
  'downstream_task_ids?': 'string[]',
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'execution_timeout?': type(TimeDeltaSchema).or('null'),
  'extra_links?': type(type({ 'class_ref?': ClassReferenceSchema })).array(),
  'is_mapped?': 'boolean',
  'owner?': 'string',
  'pool?': 'string',
  'pool_slots?': 'number',
  'priority_weight?': 'number',
  'queue?': 'string | null',
  'retries?': 'number',
  'retry_delay?': type(TimeDeltaSchema).or('null'),
  'retry_exponential_backoff?': 'boolean',
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'sub_dag?': DAGSchema,
  'task_id?': 'string',
  'template_fields?': 'string[]',
  'trigger_rule?': TriggerRuleSchema,
  'ui_color?': ColorSchema,
  'ui_fgcolor?': ColorSchema,
  'wait_for_downstream?': 'boolean',
  'weight_rule?': WeightRuleSchema,
}).describe(
  'For details see:\n[airflow.models.BaseOperator](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.BaseOperator)\n',
)

export type Task = typeof TaskSchema.infer

export const TaskCollectionSchema = type({ 'tasks?': type(TaskSchema).array() }).describe(
  'Collection of tasks.',
)

export type TaskCollection = typeof TaskCollectionSchema.infer

export const TriggerSchema = type({
  'classpath?': 'string',
  'created_date?': 'string',
  'id?': 'number.integer',
  'kwargs?': 'string',
  'triggerer_id?': 'number.integer | null',
})

export type Trigger = typeof TriggerSchema.infer

export const TaskInstanceSchema = type({
  'dag_id?': 'string',
  'dag_run_id?': type('string').describe(
    'The DagRun ID for this task instance\n\n*New in version 2.3.0*\n',
  ),
  'duration?': 'number | null',
  'end_date?': 'string | null',
  'execution_date?': 'string',
  'executor_config?': 'string',
  'hostname?': 'string',
  'map_index?': 'number.integer',
  'max_tries?': 'number.integer',
  'note?': type('string | null').describe(
    'Contains manually entered notes by the user about the TaskInstance.\n\n*New in version 2.5.0*\n',
  ),
  'operator?': type('string | null').describe(
    '*Changed in version 2.1.1*&#58; Field becomes nullable.\n',
  ),
  'pid?': 'number.integer | null',
  'pool?': 'string',
  'pool_slots?': 'number.integer',
  'priority_weight?': 'number.integer | null',
  'queue?': 'string | null',
  'queued_when?': 'string | null',
  'rendered_fields?': type({}).describe(
    'JSON object describing rendered fields.\n\n*New in version 2.3.0*\n',
  ),
  'sla_miss?': type(SLAMissSchema).or('null'),
  'start_date?': 'string | null',
  'state?': type(TaskStateSchema).or('null'),
  'task_id?': 'string',
  'trigger?': type(TriggerSchema).or('null'),
  'triggerer_job?': type(JobSchema).or('null'),
  'try_number?': 'number.integer',
  'unixname?': 'string',
})

export type TaskInstance = typeof TaskInstanceSchema.infer

export const TaskInstanceCollectionSchema = type(
  type({ 'task_instances?': type(TaskInstanceSchema).array() }),
)
  .and(CollectionInfoSchema)
  .describe(
    "Collection of task instances.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  )

export type TaskInstanceCollection = typeof TaskInstanceCollectionSchema.infer

export const TaskInstanceReferenceSchema = type({
  'dag_id?': type('string').describe('The DAG ID.'),
  'dag_run_id?': type('string').describe('The DAG run ID.'),
  'execution_date?': 'string',
  'task_id?': type('string').describe('The task ID.'),
})

export type TaskInstanceReference = typeof TaskInstanceReferenceSchema.infer

export const TaskInstanceReferenceCollectionSchema = type({
  'task_instances?': type(TaskInstanceReferenceSchema).array(),
})

export type TaskInstanceReferenceCollection = typeof TaskInstanceReferenceCollectionSchema.infer

export const UpdateDagRunStateSchema = type({
  'state?': type("'success' | 'failed' | 'queued'").describe('The state to set this DagRun'),
}).describe('Modify the state of a DAG run.\n\n*New in version 2.2.0*\n')

export type UpdateDagRunState = typeof UpdateDagRunStateSchema.infer

export const UpdateTaskInstanceSchema = type({
  'dry_run?': type('boolean').describe(
    "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
  ),
  'new_state?': type("'success' | 'failed'").describe('Expected new state.'),
})

export type UpdateTaskInstance = typeof UpdateTaskInstanceSchema.infer

export const UpdateTaskInstancesStateSchema = type({
  'dag_run_id?': type('string').describe(
    "The task instance's DAG run ID. Either set this or execution_date but not both.\n\n*New in version 2.3.0*\n",
  ),
  'dry_run?': type('boolean').describe(
    "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be affected, but won't be modified in any way.\n",
  ),
  'execution_date?': type('string').describe(
    'The execution date. Either set this or dag_run_id but not both.',
  ),
  'include_downstream?': type('boolean').describe(
    'If set to true, downstream tasks are also affected.',
  ),
  'include_future?': type('boolean').describe(
    'If set to True, also tasks from future DAG Runs are affected.',
  ),
  'include_past?': type('boolean').describe(
    'If set to True, also tasks from past DAG Runs are affected.',
  ),
  'include_upstream?': type('boolean').describe(
    'If set to true, upstream tasks are also affected.',
  ),
  'new_state?': type("'success' | 'failed'").describe('Expected new state.'),
  'task_id?': type('string').describe('The task ID.'),
})

export type UpdateTaskInstancesState = typeof UpdateTaskInstancesStateSchema.infer

export const UserCollectionItemSchema = type({
  'active?': type('boolean | null').describe('Whether the user is active'),
  'changed_on?': type('string | null').describe('The date user was changed'),
  'created_on?': type('string | null').describe('The date user was created'),
  'email?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "The user's email.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
    ),
  'failed_login_count?': type('number.integer | null').describe(
    'The number of times the login failed',
  ),
  'first_name?': type('string').describe(
    "The user's first name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
  ),
  'last_login?': type('string | null').describe('The last user login'),
  'last_name?': type('string').describe(
    "The user's last name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
  ),
  'login_count?': type('number.integer | null').describe('The login count'),
  'roles?': type(type(type({ 'name?': 'string' })).or('null'))
    .array()
    .describe('User roles.\n\n*Changed in version 2.2.0*&#58; Field is no longer read-only.\n'),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "The username.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
    ),
}).describe('A user object.\n\n*New in version 2.1.0*\n')

export type UserCollectionItem = typeof UserCollectionItemSchema.infer

export const UserSchema = type(UserCollectionItemSchema)
  .and(type({ 'password?': 'string' }))
  .describe('A user object with sensitive data.\n\n*New in version 2.1.0*\n')

export type User = typeof UserSchema.infer

export const UserCollectionSchema = type(type({ 'users?': type(UserCollectionItemSchema).array() }))
  .and(CollectionInfoSchema)
  .describe('Collection of users.\n\n*New in version 2.1.0*\n')

export type UserCollection = typeof UserCollectionSchema.infer

export const VariableCollectionItemSchema = type({
  'description?': type('string | null').describe(
    'The description of the variable.\n\n*New in version 2.4.0*\n',
  ),
  'key?': 'string',
}).describe(
  'XCom entry collection item.\nThe value field are only available when retrieving a single object due to the sensitivity of this data.',
)

export type VariableCollectionItem = typeof VariableCollectionItemSchema.infer

export const VariableSchema = type(VariableCollectionItemSchema)
  .and(type({ 'value?': 'string' }))
  .describe('Full representation of Variable')

export type Variable = typeof VariableSchema.infer

export const VariableCollectionSchema = type(
  type({ 'variables?': type(VariableCollectionItemSchema).array() }),
)
  .and(CollectionInfoSchema)
  .describe(
    "Collection of variables.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  )

export type VariableCollection = typeof VariableCollectionSchema.infer

export const VersionInfoSchema = type({
  'git_version?': type('string | null').describe('The git version (including git commit hash)'),
  'version?': type('string').describe('The version of Airflow'),
}).describe('Version information.')

export type VersionInfo = typeof VersionInfoSchema.infer

export const XComCollectionItemSchema = type({
  'dag_id?': 'string',
  'execution_date?': 'string',
  'key?': 'string',
  'task_id?': 'string',
  'timestamp?': 'string',
}).describe(
  'XCom entry collection item.\n\nThe value field is only available when reading a single object due to the size of the value.\n',
)

export type XComCollectionItem = typeof XComCollectionItemSchema.infer

export const XComSchema = type(XComCollectionItemSchema)
  .and(type({ 'value?': type('string').describe('The value') }))
  .describe('Full representations of XCom entry.')

export type XCom = typeof XComSchema.infer

export const XComCollectionSchema = type(
  type({ 'xcom_entries?': type(XComCollectionItemSchema).array() }),
)
  .and(CollectionInfoSchema)
  .describe(
    "Collection of XCom entries.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  )

export type XComCollection = typeof XComCollectionSchema.infer

export const ConnectionIDParamsSchema = type('string')
export const ContinuationTokenParamsSchema = type('string')
export const DAGIDParamsSchema = type('string')
export const DAGRunIDParamsSchema = type('string')
export const DatasetURIParamsSchema = type('string')
export const EventLogIDParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const FileTokenParamsSchema = type('string')
export const FilterDatasetIDParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const FilterDurationGTEParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const FilterDurationLTEParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const FilterEndDateGTEParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const FilterEndDateLTEParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const FilterExecutionDateGTEParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const FilterExecutionDateLTEParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const FilterMapIndexParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const FilterPoolParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const FilterQueueParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const FilterSourceDAGIDParamsSchema = type('string')
export const FilterSourceMapIndexParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const FilterSourceRunIDParamsSchema = type('string')
export const FilterSourceTaskIDParamsSchema = type('string')
export const FilterStartDateGTEParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const FilterStartDateLTEParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const FilterStateParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const FilterTagsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const FullContentParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ImportErrorIDParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const MapIndexParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const OnlyActiveParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const OrderByParamsSchema = type('string')
export const PageLimitParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PageOffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const PoolNameParamsSchema = type('string')
export const RoleNameParamsSchema = type('string')
export const TaskIDParamsSchema = type('string')
export const TaskTryNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const UpdateMaskParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const UsernameParamsSchema = type('string')
export const VariableKeyParamsSchema = type('string')
export const XComKeyParamsSchema = type('string')

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }
export const GoogleOpenIdSecurityScheme = {
  openIdConnectUrl: 'https://accounts.google.com/.well-known/openid-configuration',
  type: 'openIdConnect',
}
export const KerberosSecurityScheme = { scheme: 'negotiate', type: 'http' }

export const AlreadyExistsResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'An existing resource conflicts with the request.',
}
export const BadRequestResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Client specified an invalid argument.',
}
export const MethodNotAllowedResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Request method is known by the server but is not supported by the target resource.',
}
export const NotAcceptableResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'A specified Accept header is not allowed.',
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'A specified resource is not found.',
}
export const PermissionDeniedResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Client does not have sufficient permission.',
}
export const UnauthenticatedResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Request not authenticated due to missing, invalid, authentication info.',
}
export const UnknownResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Unknown server error.',
}

export const getConfigHandler = defineHandler({
  response: { '~standard': ConfigSchema['~standard'] },
})

export const getConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
    })['~standard'],
  },
  response: { '~standard': ConnectionCollectionSchema['~standard'] },
})

export const postConnectionsHandler = defineHandler({
  json: { '~standard': ConnectionSchema['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const postConnectionsTestHandler = defineHandler({
  json: { '~standard': ConnectionSchema['~standard'] },
  response: { '~standard': ConnectionTestSchema['~standard'] },
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string' })['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string' })['~standard'] },
})

export const patchConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'update_mask?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': ConnectionSchema['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const getDagSourcesFileTokenHandler = defineHandler({
  param: { '~standard': type({ file_token: 'string' })['~standard'] },
  response: { '~standard': type({ 'content?': 'string' })['~standard'] },
})

export const getDagWarningsHandler = defineHandler({
  query: {
    '~standard': type({
      'dag_id?': 'string',
      'warning_type?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
    })['~standard'],
  },
  response: { '~standard': DagWarningCollectionSchema['~standard'] },
})

export const getDagsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'only_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dag_id_pattern?': 'string',
    })['~standard'],
  },
  response: { '~standard': DAGCollectionSchema['~standard'] },
})

export const patchDagsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'update_mask?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'only_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      dag_id_pattern: 'string',
    })['~standard'],
  },
  json: { '~standard': DAGSchema['~standard'] },
  response: { '~standard': DAGCollectionSchema['~standard'] },
})

export const getDagsDagIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  response: { '~standard': DAGSchema['~standard'] },
})

export const deleteDagsDagIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
})

export const patchDagsDagIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'update_mask?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': DAGSchema['~standard'] },
  response: { '~standard': DAGSchema['~standard'] },
})

export const postDagsDagIdClearTaskInstancesHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  json: { '~standard': ClearTaskInstancesSchema['~standard'] },
  response: { '~standard': TaskInstanceReferenceCollectionSchema['~standard'] },
})

export const getDagsDagIdDagRunsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'execution_date_gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'execution_date_lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_date_gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_date_lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date_gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date_lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': 'string',
    })['~standard'],
  },
  response: { '~standard': DAGRunCollectionSchema['~standard'] },
})

export const postDagsDagIdDagRunsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  json: { '~standard': DAGRunSchema['~standard'] },
  response: { '~standard': DAGRunSchema['~standard'] },
})

export const getDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  response: { '~standard': DAGRunSchema['~standard'] },
})

export const deleteDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
})

export const patchDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  json: { '~standard': UpdateDagRunStateSchema['~standard'] },
  response: { '~standard': DAGRunSchema['~standard'] },
})

export const postDagsDagIdDagRunsDagRunIdClearHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  json: { '~standard': ClearDagRunSchema['~standard'] },
  response: { '~standard': DAGRunSchema['~standard'] },
})

export const patchDagsDagIdDagRunsDagRunIdSetNoteHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  json: { '~standard': SetDagRunNoteSchema['~standard'] },
  response: { '~standard': DAGRunSchema['~standard'] },
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'execution_date_gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'execution_date_lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_date_gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_date_lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date_gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date_lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'duration_gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'duration_lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pool?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'queue?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': TaskInstanceCollectionSchema['~standard'] },
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  response: { '~standard': TaskInstanceSchema['~standard'] },
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  json: { '~standard': UpdateTaskInstanceSchema['~standard'] },
  response: { '~standard': TaskInstanceReferenceSchema['~standard'] },
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  response: { '~standard': ExtraLinkCollectionSchema['~standard'] },
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'execution_date_gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'execution_date_lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_date_gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_date_lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date_gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date_lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'duration_gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'duration_lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pool?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'queue?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': 'string',
    })['~standard'],
  },
  response: { '~standard': TaskInstanceCollectionSchema['~standard'] },
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberHandler = defineHandler(
  {
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        task_try_number: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'full_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'token?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({ 'content?': 'string', 'continuation_token?': 'string' })['~standard'],
    },
  },
)

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNoteHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  json: { '~standard': SetTaskInstanceNoteSchema['~standard'] },
  response: { '~standard': TaskInstanceSchema['~standard'] },
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': XComCollectionSchema['~standard'] },
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        xcom_key: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'deserialize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': XComSchema['~standard'] },
  })

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: {
    '~standard': type({
      dag_id: 'string',
      dag_run_id: 'string',
      task_id: 'string',
      map_index: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TaskInstanceSchema['~standard'] },
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: {
    '~standard': type({
      dag_id: 'string',
      dag_run_id: 'string',
      task_id: 'string',
      map_index: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': UpdateTaskInstanceSchema['~standard'] },
  response: { '~standard': TaskInstanceReferenceSchema['~standard'] },
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNoteHandler = defineHandler(
  {
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    json: { '~standard': SetTaskInstanceNoteSchema['~standard'] },
    response: { '~standard': TaskInstanceSchema['~standard'] },
  },
)

export const getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  response: { '~standard': DatasetEventCollectionSchema['~standard'] },
})

export const getDagsDagIdDetailsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  response: { '~standard': DAGDetailSchema['~standard'] },
})

export const getDagsDagIdTasksHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'order_by?': 'string' })['~standard'] },
  response: { '~standard': TaskCollectionSchema['~standard'] },
})

export const getDagsDagIdTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', task_id: 'string' })['~standard'] },
  response: { '~standard': TaskSchema['~standard'] },
})

export const postDagsDagIdUpdateTaskInstancesStateHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  json: { '~standard': UpdateTaskInstancesStateSchema['~standard'] },
  response: { '~standard': TaskInstanceReferenceCollectionSchema['~standard'] },
})

export const postDagsDagRunsListHandler = defineHandler({
  json: { '~standard': ListDagRunsFormSchema['~standard'] },
  response: { '~standard': DAGRunCollectionSchema['~standard'] },
})

export const postDagsDagRunsTaskInstancesListHandler = defineHandler({
  json: { '~standard': ListTaskInstanceFormSchema['~standard'] },
  response: { '~standard': TaskInstanceCollectionSchema['~standard'] },
})

export const getDatasetsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
      'uri_pattern?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatasetCollectionSchema['~standard'] },
})

export const getDatasetsEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
      'dataset_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source_dag_id?': 'string',
      'source_task_id?': 'string',
      'source_run_id?': 'string',
      'source_map_index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DatasetEventCollectionSchema['~standard'] },
})

export const getDatasetsUriHandler = defineHandler({
  param: { '~standard': type({ uri: 'string' })['~standard'] },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getEventLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
    })['~standard'],
  },
  response: { '~standard': EventLogCollectionSchema['~standard'] },
})

export const getEventLogsEventLogIdHandler = defineHandler({
  param: {
    '~standard': type({
      event_log_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EventLogSchema['~standard'] },
})

export const getHealthHandler = defineHandler({
  response: { '~standard': HealthInfoSchema['~standard'] },
})

export const getImportErrorsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
    })['~standard'],
  },
  response: { '~standard': ImportErrorCollectionSchema['~standard'] },
})

export const getImportErrorsImportErrorIdHandler = defineHandler({
  param: {
    '~standard': type({
      import_error_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ImportErrorSchema['~standard'] },
})

export const getPermissionsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': ActionCollectionSchema['~standard'] },
})

export const getPluginsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': PluginCollectionSchema['~standard'] },
})

export const getPoolsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
    })['~standard'],
  },
  response: { '~standard': PoolCollectionSchema['~standard'] },
})

export const postPoolsHandler = defineHandler({
  json: { '~standard': PoolSchema['~standard'] },
  response: { '~standard': PoolSchema['~standard'] },
})

export const getPoolsPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  response: { '~standard': PoolSchema['~standard'] },
})

export const deletePoolsPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
})

export const patchPoolsPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'update_mask?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': PoolSchema['~standard'] },
  response: { '~standard': PoolSchema['~standard'] },
})

export const getProvidersHandler = defineHandler({
  response: { '~standard': type(ProviderCollectionSchema).and(CollectionInfoSchema)['~standard'] },
})

export const getRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
    })['~standard'],
  },
  response: { '~standard': RoleCollectionSchema['~standard'] },
})

export const postRolesHandler = defineHandler({
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const getRolesRoleNameHandler = defineHandler({
  param: { '~standard': type({ role_name: 'string' })['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const deleteRolesRoleNameHandler = defineHandler({
  param: { '~standard': type({ role_name: 'string' })['~standard'] },
})

export const patchRolesRoleNameHandler = defineHandler({
  param: { '~standard': type({ role_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'update_mask?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserCollectionSchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': UserCollectionItemSchema['~standard'] },
})

export const deleteUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
})

export const patchUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'update_mask?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const getVariablesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
    })['~standard'],
  },
  response: { '~standard': VariableCollectionSchema['~standard'] },
})

export const postVariablesHandler = defineHandler({
  json: { '~standard': VariableSchema['~standard'] },
  response: { '~standard': VariableSchema['~standard'] },
})

export const getVariablesVariableKeyHandler = defineHandler({
  param: { '~standard': type({ variable_key: 'string' })['~standard'] },
  response: { '~standard': VariableSchema['~standard'] },
})

export const deleteVariablesVariableKeyHandler = defineHandler({
  param: { '~standard': type({ variable_key: 'string' })['~standard'] },
})

export const patchVariablesVariableKeyHandler = defineHandler({
  param: { '~standard': type({ variable_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'update_mask?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': VariableSchema['~standard'] },
  response: { '~standard': VariableSchema['~standard'] },
})

export const getVersionHandler = defineHandler({
  response: { '~standard': VersionInfoSchema['~standard'] },
})
