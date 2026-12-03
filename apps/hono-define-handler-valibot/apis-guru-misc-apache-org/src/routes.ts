import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActionSchema = v.pipe(
  v.partial(
    v.object({ name: v.pipe(v.string(), v.description('The name of the permission "action"')) }),
  ),
  v.description('An action Item.\n\n*New in version 2.1.0*\n'),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const CollectionInfoSchema = v.pipe(
  v.partial(
    v.object({
      total_entries: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of objects in the current result set.'),
      ),
    }),
  ),
  v.description('Metadata about collection.'),
)

export type CollectionInfo = v.InferOutput<typeof CollectionInfoSchema>

export const ActionCollectionSchema = v.pipe(
  v.intersect([v.partial(v.object({ actions: v.array(ActionSchema) })), CollectionInfoSchema]),
  v.description('A collection of actions.\n\n*New in version 2.1.0*\n'),
)

export type ActionCollection = v.InferOutput<typeof ActionCollectionSchema>

export const ResourceSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('The name of the resource')) })),
  v.description('A resource on which permissions are granted.\n\n*New in version 2.1.0*\n'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ActionResourceSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(ActionSchema, v.description('The permission action')),
      resource: v.pipe(ResourceSchema, v.description('The permission resource')),
    }),
  ),
  v.description('The Action-Resource item.\n\n*New in version 2.1.0*\n'),
)

export type ActionResource = v.InferOutput<typeof ActionResourceSchema>

export const DagStateSchema = v.pipe(
  v.picklist(['queued', 'running', 'success', 'failed']),
  v.description(
    "DAG State.\n\n*Changed in version 2.1.3*&#58; 'queued' is added as a possible value.\n",
  ),
)

export type DagState = v.InferOutput<typeof DagStateSchema>

export const BasicDAGRunSchema = v.partial(
  v.object({
    dag_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
    data_interval_end: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    data_interval_start: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    end_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    logical_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
      ),
    ),
    run_id: v.pipe(v.string(), v.description('Run ID.\n')),
    start_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(DagStateSchema, v.metadata({ readOnly: true })),
  }),
)

export type BasicDAGRun = v.InferOutput<typeof BasicDAGRunSchema>

export const ClassReferenceSchema = v.pipe(
  v.partial(
    v.object({
      class_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      module_path: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.description('Class reference'),
)

export type ClassReference = v.InferOutput<typeof ClassReferenceSchema>

export const ClearDagRunSchema = v.object({
  dry_run: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
    ),
  ),
})

export type ClearDagRun = v.InferOutput<typeof ClearDagRunSchema>

export const ClearTaskInstancesSchema = v.object({
  dag_run_id: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The DagRun ID for this task instance')),
  ),
  dry_run: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
    ),
  ),
  end_date: v.optional(v.pipe(v.string(), v.description('The maximum execution date to clear.'))),
  include_downstream: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to true, downstream tasks are also affected.'),
  ),
  include_future: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to True, also tasks from future DAG Runs are affected.'),
  ),
  include_parentdag: v.optional(
    v.pipe(v.boolean(), v.description('Clear tasks in the parent dag of the subdag.')),
  ),
  include_past: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to True, also tasks from past DAG Runs are affected.'),
  ),
  include_subdags: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Clear tasks in subdags and clear external tasks indicated by ExternalTaskMarker.',
      ),
    ),
  ),
  include_upstream: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If set to true, upstream tasks are also affected.'),
  ),
  only_failed: v.pipe(v.optional(v.boolean(), true), v.description('Only clear failed tasks.')),
  only_running: v.pipe(v.optional(v.boolean(), false), v.description('Only clear running tasks.')),
  reset_dag_runs: v.optional(
    v.pipe(v.boolean(), v.description('Set state of DAG runs to RUNNING.')),
  ),
  start_date: v.optional(v.pipe(v.string(), v.description('The minimum execution date to clear.'))),
  task_ids: v.optional(
    v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('A list of task ids to clear.\n\n*New in version 2.1.0*\n'),
    ),
  ),
})

export type ClearTaskInstances = v.InferOutput<typeof ClearTaskInstancesSchema>

export const ColorSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^#[a-fA-F0-9]{3,6}$/)),
  v.description('Color in hexadecimal notation.'),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const ConfigOptionSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.metadata({ readOnly: true })),
      value: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.description('The option of configuration.'),
)

export type ConfigOption = v.InferOutput<typeof ConfigOptionSchema>

export const ConfigSectionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      options: v.array(ConfigOptionSchema),
    }),
  ),
  v.description('The section of configuration.'),
)

export type ConfigSection = v.InferOutput<typeof ConfigSectionSchema>

export const ConfigSchema = v.pipe(
  v.partial(v.object({ sections: v.array(ConfigSectionSchema) })),
  v.description('The configuration.'),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const ConnectionCollectionItemSchema = v.pipe(
  v.partial(
    v.object({
      conn_type: v.pipe(v.string(), v.description('The connection type.')),
      connection_id: v.pipe(v.string(), v.description('The connection ID.')),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('The description of the connection.'),
      ),
      host: v.pipe(v.nullable(v.string()), v.description('Host of the connection.')),
      login: v.pipe(v.nullable(v.string()), v.description('Login of the connection.')),
      port: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Port of the connection.'),
      ),
      schema: v.pipe(v.nullable(v.string()), v.description('Schema of the connection.')),
    }),
  ),
  v.description(
    'Connection collection item.\nThe password and extra fields are only available when retrieving a single object due to the sensitivity of this data.\n',
  ),
)

export type ConnectionCollectionItem = v.InferOutput<typeof ConnectionCollectionItemSchema>

export const ConnectionSchema = v.pipe(
  v.intersect([
    ConnectionCollectionItemSchema,
    v.partial(
      v.object({
        extra: v.pipe(
          v.nullable(v.string()),
          v.description('Other values that cannot be put into another field, e.g. RSA keys.'),
        ),
        password: v.pipe(
          v.string(),
          v.description('Password of the connection.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    ),
  ]),
  v.description('Full representation of the connection.'),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const ConnectionCollectionSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ connections: v.array(ConnectionCollectionItemSchema) })),
    CollectionInfoSchema,
  ]),
  v.description(
    "Collection of connections.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  ),
)

export type ConnectionCollection = v.InferOutput<typeof ConnectionCollectionSchema>

export const ConnectionTestSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('The success or failure message of the request.')),
      status: v.pipe(v.boolean(), v.description('The status of the request.')),
    }),
  ),
  v.description('Connection test results.\n\n*New in version 2.2.0*\n'),
)

export type ConnectionTest = v.InferOutput<typeof ConnectionTestSchema>

export const CronExpressionSchema = v.pipe(
  v.nullable(v.object({ __type: v.string(), value: v.string() })),
  v.description('Cron expression'),
)

export type CronExpression = v.InferOutput<typeof CronExpressionSchema>

export const TimeDeltaSchema = v.pipe(
  v.object({
    __type: v.string(),
    days: v.pipe(v.number(), v.integer()),
    microseconds: v.pipe(v.number(), v.integer()),
    seconds: v.pipe(v.number(), v.integer()),
  }),
  v.description('Time delta'),
)

export type TimeDelta = v.InferOutput<typeof TimeDeltaSchema>

export const RelativeDeltaSchema = v.pipe(
  v.object({
    __type: v.string(),
    day: v.pipe(v.number(), v.integer()),
    days: v.pipe(v.number(), v.integer()),
    hour: v.pipe(v.number(), v.integer()),
    hours: v.pipe(v.number(), v.integer()),
    leapdays: v.pipe(v.number(), v.integer()),
    microsecond: v.pipe(v.number(), v.integer()),
    microseconds: v.pipe(v.number(), v.integer()),
    minute: v.pipe(v.number(), v.integer()),
    minutes: v.pipe(v.number(), v.integer()),
    month: v.pipe(v.number(), v.integer()),
    months: v.pipe(v.number(), v.integer()),
    second: v.pipe(v.number(), v.integer()),
    seconds: v.pipe(v.number(), v.integer()),
    year: v.pipe(v.number(), v.integer()),
    years: v.pipe(v.number(), v.integer()),
  }),
  v.description('Relative delta'),
)

export type RelativeDelta = v.InferOutput<typeof RelativeDeltaSchema>

export const ScheduleIntervalSchema = v.pipe(
  v.nullable(v.union([TimeDeltaSchema, RelativeDeltaSchema, CronExpressionSchema])),
  v.description(
    "Schedule interval. Defines how often DAG runs, this object gets added to your latest task instance's\nexecution_date to figure out the next schedule.\n",
  ),
  v.metadata({ readOnly: true }),
)

export type ScheduleInterval = v.InferOutput<typeof ScheduleIntervalSchema>

export const TagSchema = v.pipe(v.partial(v.object({ name: v.string() })), v.description('Tag'))

export type Tag = v.InferOutput<typeof TagSchema>

export const DAGSchema = v.pipe(
  v.partial(
    v.object({
      dag_id: v.pipe(
        v.string(),
        v.description('The ID of the DAG.'),
        v.metadata({ readOnly: true }),
      ),
      default_view: v.pipe(
        v.nullable(v.string()),
        v.description('Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description(
          'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      file_token: v.pipe(
        v.string(),
        v.description(
          'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      fileloc: v.pipe(
        v.string(),
        v.description('The absolute path to the file.'),
        v.metadata({ readOnly: true }),
      ),
      has_import_errors: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether the DAG has import errors\n\n*New in version 2.3.0*\n'),
        v.metadata({ readOnly: true }),
      ),
      has_task_concurrency_limits: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n'),
        v.metadata({ readOnly: true }),
      ),
      is_active: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      is_paused: v.pipe(v.nullable(v.boolean()), v.description('Whether the DAG is paused.')),
      is_subdag: v.pipe(
        v.boolean(),
        v.description('Whether the DAG is SubDAG.'),
        v.metadata({ readOnly: true }),
      ),
      last_expired: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      last_parsed_time: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The last time the DAG was parsed.\n\n*New in version 2.3.0*\n'),
        v.metadata({ readOnly: true }),
      ),
      last_pickled: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The last time the DAG was pickled.\n\n*New in version 2.3.0*\n'),
        v.metadata({ readOnly: true }),
      ),
      max_active_runs: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n'),
        v.metadata({ readOnly: true }),
      ),
      max_active_tasks: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      next_dagrun: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The logical date of the next dag run.\n\n*New in version 2.3.0*\n'),
        v.metadata({ readOnly: true }),
      ),
      next_dagrun_create_after: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      next_dagrun_data_interval_end: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n'),
        v.metadata({ readOnly: true }),
      ),
      next_dagrun_data_interval_start: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n'),
        v.metadata({ readOnly: true }),
      ),
      owners: v.pipe(v.array(v.string()), v.metadata({ readOnly: true })),
      pickle_id: v.pipe(
        v.nullable(v.string()),
        v.description('Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n'),
        v.metadata({ readOnly: true }),
      ),
      root_dag_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
        ),
        v.metadata({ readOnly: true }),
      ),
      schedule_interval: ScheduleIntervalSchema,
      scheduler_lock: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      tags: v.pipe(
        v.nullable(v.array(TagSchema)),
        v.description('List of tags.'),
        v.metadata({ readOnly: true }),
      ),
      timetable_description: v.pipe(
        v.nullable(v.string()),
        v.description('Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('DAG'),
)

export type DAG = v.InferOutput<typeof DAGSchema>

export const DAGCollectionSchema = v.pipe(
  v.intersect([v.partial(v.object({ dags: v.array(DAGSchema) })), CollectionInfoSchema]),
  v.description(
    "Collection of DAGs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  ),
)

export type DAGCollection = v.InferOutput<typeof DAGCollectionSchema>

export const TimezoneSchema = v.string()

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const DAGDetailSchema = v.pipe(
  v.intersect([
    DAGSchema,
    v.partial(
      v.object({
        catchup: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        concurrency: v.pipe(v.number(), v.metadata({ readOnly: true })),
        dag_run_timeout: v.nullable(TimeDeltaSchema),
        default_view: v.pipe(v.string(), v.metadata({ readOnly: true })),
        doc_md: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
        end_date: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description("The DAG's end date.\n\n*New in version 2.3.0*.\n"),
          v.metadata({ readOnly: true }),
        ),
        is_paused_upon_creation: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether the DAG is paused upon creation.\n\n*New in version 2.3.0*\n'),
          v.metadata({ readOnly: true }),
        ),
        last_parsed: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The last time the DAG was parsed.\n\n*New in version 2.3.0*\n'),
          v.metadata({ readOnly: true }),
        ),
        orientation: v.pipe(v.string(), v.metadata({ readOnly: true })),
        params: v.pipe(
          v.object({}),
          v.description('User-specified DAG params.\n\n*New in version 2.0.1*\n'),
          v.metadata({ readOnly: true }),
        ),
        render_template_as_native_obj: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether to render templates as native Python objects.\n\n*New in version 2.3.0*\n',
          ),
          v.metadata({ readOnly: true }),
        ),
        start_date: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            "The DAG's start date.\n\n*Changed in version 2.0.1*&#58; Field becomes nullable.\n",
          ),
          v.metadata({ readOnly: true }),
        ),
        template_search_path: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('The template search path.\n\n*New in version 2.3.0*\n'),
        ),
        timezone: TimezoneSchema,
      }),
    ),
  ]),
  v.description(
    'DAG details.\n\nFor details see:\n[airflow.models.DAG](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.DAG)\n',
  ),
)

export type DAGDetail = v.InferOutput<typeof DAGDetailSchema>

export const DAGRunSchema = v.object({
  conf: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'JSON object describing additional configuration parameters.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n',
      ),
    ),
  ),
  dag_id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  dag_run_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Run ID.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nIf not provided, a value will be generated based on execution_date.\n\nIf the specified dag_run_id is in use, the creation request fails with an ALREADY_EXISTS error.\n\nThis together with DAG_ID are a unique key.\n',
      ),
    ),
  ),
  data_interval_end: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  data_interval_start: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  end_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  execution_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        "The execution date. This is the same as logical_date, kept for backwards compatibility.\nIf both this field and logical_date are provided but with different values, the request\nwill fail with an BAD_REQUEST error.\n\n*Changed in version 2.2.0*&#58; Field becomes nullable.\n\n*Deprecated since version 2.2.0*&#58; Use 'logical_date' instead.\n",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  external_trigger: v.pipe(v.optional(v.boolean(), true), v.metadata({ readOnly: true })),
  last_scheduling_decision: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  logical_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
      ),
    ),
  ),
  note: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Contains manually entered notes by the user about the DagRun.\n\n*New in version 2.5.0*\n',
      ),
    ),
  ),
  run_type: v.optional(
    v.pipe(
      v.picklist(['backfill', 'manual', 'scheduled', 'dataset_triggered']),
      v.metadata({ readOnly: true }),
    ),
  ),
  start_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  state: v.optional(v.pipe(DagStateSchema, v.metadata({ readOnly: true }))),
})

export type DAGRun = v.InferOutput<typeof DAGRunSchema>

export const DAGRunCollectionSchema = v.pipe(
  v.intersect([v.partial(v.object({ dag_runs: v.array(DAGRunSchema) })), CollectionInfoSchema]),
  v.description(
    "Collection of DAG runs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  ),
)

export type DAGRunCollection = v.InferOutput<typeof DAGRunCollectionSchema>

export const DagScheduleDatasetReferenceSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(v.string(), v.description('The dataset reference creation time')),
      dag_id: v.pipe(
        v.nullable(v.string()),
        v.description('The DAG ID that depends on the dataset.'),
      ),
      updated_at: v.pipe(v.string(), v.description('The dataset reference update time')),
    }),
  ),
  v.description('A datasets reference to a downstream DAG.\n\n*New in version 2.4.0*\n'),
)

export type DagScheduleDatasetReference = v.InferOutput<typeof DagScheduleDatasetReferenceSchema>

export const DagWarningSchema = v.partial(
  v.object({
    dag_id: v.pipe(v.string(), v.description('The dag_id.'), v.metadata({ readOnly: true })),
    message: v.pipe(
      v.string(),
      v.description('The message for the dag warning.'),
      v.metadata({ readOnly: true }),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description('The time when this warning was logged.'),
      v.metadata({ readOnly: true }),
    ),
    warning_type: v.pipe(
      v.string(),
      v.description('The warning type for the dag warning.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type DagWarning = v.InferOutput<typeof DagWarningSchema>

export const DagWarningCollectionSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ import_errors: v.array(DagWarningSchema) })),
    CollectionInfoSchema,
  ]),
  v.description('Collection of DAG warnings.\n'),
)

export type DagWarningCollection = v.InferOutput<typeof DagWarningCollectionSchema>

export const TaskOutletDatasetReferenceSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(v.string(), v.description('The dataset creation time')),
      dag_id: v.pipe(v.nullable(v.string()), v.description('The DAG ID that updates the dataset.')),
      task_id: v.pipe(
        v.nullable(v.string()),
        v.description('The task ID that updates the dataset.'),
      ),
      updated_at: v.pipe(v.string(), v.description('The dataset update time')),
    }),
  ),
  v.description('A datasets reference to an upstream task.\n\n*New in version 2.4.0*\n'),
)

export type TaskOutletDatasetReference = v.InferOutput<typeof TaskOutletDatasetReferenceSchema>

export const DatasetSchema = v.pipe(
  v.partial(
    v.object({
      consuming_dags: v.array(DagScheduleDatasetReferenceSchema),
      created_at: v.pipe(v.string(), v.description('The dataset creation time')),
      extra: v.pipe(v.nullable(v.object({})), v.description('The dataset extra')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The dataset id')),
      producing_tasks: v.array(TaskOutletDatasetReferenceSchema),
      updated_at: v.pipe(v.string(), v.description('The dataset update time')),
      uri: v.pipe(v.string(), v.description('The dataset uri')),
    }),
  ),
  v.description('A dataset item.\n\n*New in version 2.4.0*\n'),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DatasetCollectionSchema = v.pipe(
  v.intersect([v.partial(v.object({ datasets: v.array(DatasetSchema) })), CollectionInfoSchema]),
  v.description('A collection of datasets.\n\n*New in version 2.4.0*\n'),
)

export type DatasetCollection = v.InferOutput<typeof DatasetCollectionSchema>

export const DatasetEventSchema = v.pipe(
  v.partial(
    v.object({
      created_dagruns: v.array(BasicDAGRunSchema),
      dataset_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The dataset id')),
      dataset_uri: v.pipe(v.string(), v.description('The URI of the dataset')),
      extra: v.pipe(v.nullable(v.object({})), v.description('The dataset event extra')),
      source_dag_id: v.pipe(
        v.nullable(v.string()),
        v.description('The DAG ID that updated the dataset.'),
      ),
      source_map_index: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The task map index that updated the dataset.'),
      ),
      source_run_id: v.pipe(
        v.nullable(v.string()),
        v.description('The DAG run ID that updated the dataset.'),
      ),
      source_task_id: v.pipe(
        v.nullable(v.string()),
        v.description('The task ID that updated the dataset.'),
      ),
      timestamp: v.pipe(v.string(), v.description('The dataset event creation time')),
    }),
  ),
  v.description('A dataset event.\n\n*New in version 2.4.0*\n'),
)

export type DatasetEvent = v.InferOutput<typeof DatasetEventSchema>

export const DatasetEventCollectionSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ dataset_events: v.array(DatasetEventSchema) })),
    CollectionInfoSchema,
  ]),
  v.description('A collection of dataset events.\n\n*New in version 2.4.0*\n'),
)

export type DatasetEventCollection = v.InferOutput<typeof DatasetEventCollectionSchema>

export const ErrorSchema = v.pipe(
  v.object({
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description('A human-readable explanation specific to this occurrence of the problem.'),
      ),
    ),
    instance: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A URI reference that identifies the specific occurrence of the problem. It may or may\nnot yield further information if dereferenced.\n',
        ),
      ),
    ),
    status: v.pipe(
      v.number(),
      v.description(
        'The HTTP status code generated by the API server for this occurrence of the problem.',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('A short, human-readable summary of the problem type.'),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type. This specification\nencourages that, when dereferenced, it provide human-readable documentation for\nthe problem type.\n',
      ),
    ),
  }),
  v.description('[RFC7807](https://tools.ietf.org/html/rfc7807) compliant response.\n'),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const EventLogSchema = v.pipe(
  v.partial(
    v.object({
      dag_id: v.pipe(
        v.nullable(v.string()),
        v.description('The DAG ID'),
        v.metadata({ readOnly: true }),
      ),
      event: v.pipe(
        v.string(),
        v.description('A key describing the type of event.'),
        v.metadata({ readOnly: true }),
      ),
      event_log_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The event log ID'),
        v.metadata({ readOnly: true }),
      ),
      execution_date: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'When the event was dispatched for an object having execution_date, the value of this field.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      extra: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Other information that was not included in the other fields, e.g. the complete CLI command.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      owner: v.pipe(
        v.string(),
        v.description('Name of the user who triggered these events a.'),
        v.metadata({ readOnly: true }),
      ),
      task_id: v.pipe(
        v.nullable(v.string()),
        v.description('The DAG ID'),
        v.metadata({ readOnly: true }),
      ),
      when: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when these events happened.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Log of user operations via CLI or Web UI.'),
)

export type EventLog = v.InferOutput<typeof EventLogSchema>

export const EventLogCollectionSchema = v.pipe(
  v.intersect([v.partial(v.object({ event_logs: v.array(EventLogSchema) })), CollectionInfoSchema]),
  v.description(
    "Collection of event logs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  ),
)

export type EventLogCollection = v.InferOutput<typeof EventLogCollectionSchema>

export const ExtraLinkSchema = v.pipe(
  v.partial(
    v.object({
      class_ref: ClassReferenceSchema,
      href: v.pipe(v.string(), v.metadata({ readOnly: true })),
      name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.description('Additional links containing additional information about the task.'),
)

export type ExtraLink = v.InferOutput<typeof ExtraLinkSchema>

export const ExtraLinkCollectionSchema = v.pipe(
  v.partial(v.object({ extra_links: v.array(ExtraLinkSchema) })),
  v.description('The collection of extra links.'),
)

export type ExtraLinkCollection = v.InferOutput<typeof ExtraLinkCollectionSchema>

export const HealthStatusSchema = v.pipe(
  v.picklist(['healthy', 'unhealthy']),
  v.description('Health status'),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const MetadatabaseStatusSchema = v.pipe(
  v.partial(v.object({ status: HealthStatusSchema })),
  v.description('The status of the metadatabase.'),
)

export type MetadatabaseStatus = v.InferOutput<typeof MetadatabaseStatusSchema>

export const SchedulerStatusSchema = v.pipe(
  v.partial(
    v.object({
      latest_scheduler_heartbeat: v.pipe(
        v.nullable(v.string()),
        v.description('The time the scheduler last do a heartbeat.'),
        v.metadata({ readOnly: true }),
      ),
      status: HealthStatusSchema,
    }),
  ),
  v.description('The status and the latest scheduler heartbeat.'),
)

export type SchedulerStatus = v.InferOutput<typeof SchedulerStatusSchema>

export const HealthInfoSchema = v.pipe(
  v.partial(v.object({ metadatabase: MetadatabaseStatusSchema, scheduler: SchedulerStatusSchema })),
  v.description('Instance status information.'),
)

export type HealthInfo = v.InferOutput<typeof HealthInfoSchema>

export const ImportErrorSchema = v.partial(
  v.object({
    filename: v.pipe(v.string(), v.description('The filename'), v.metadata({ readOnly: true })),
    import_error_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The import error ID.'),
      v.metadata({ readOnly: true }),
    ),
    stack_trace: v.pipe(
      v.string(),
      v.description('The full stackstrace..'),
      v.metadata({ readOnly: true }),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description('The time when this error was created.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ImportError = v.InferOutput<typeof ImportErrorSchema>

export const ImportErrorCollectionSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ import_errors: v.array(ImportErrorSchema) })),
    CollectionInfoSchema,
  ]),
  v.description(
    "Collection of import errors.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  ),
)

export type ImportErrorCollection = v.InferOutput<typeof ImportErrorCollectionSchema>

export const JobSchema = v.partial(
  v.object({
    dag_id: v.nullable(v.string()),
    end_date: v.nullable(v.string()),
    executor_class: v.nullable(v.string()),
    hostname: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer()),
    job_type: v.nullable(v.string()),
    latest_heartbeat: v.nullable(v.string()),
    start_date: v.nullable(v.string()),
    state: v.nullable(v.string()),
    unixname: v.nullable(v.string()),
  }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const ListDagRunsFormSchema = v.object({
  dag_ids: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
      ),
    ),
  ),
  end_date_gte: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects greater or equal the specified date.\n\nThis can be combined with end_date_lte parameter to receive only the selected period.\n',
      ),
    ),
  ),
  end_date_lte: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with end_date_gte parameter to receive only the selected period.\n',
      ),
    ),
  ),
  execution_date_gte: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte key to receive only the selected period.\n',
      ),
    ),
  ),
  execution_date_lte: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte key to receive only the selected period.\n',
      ),
    ),
  ),
  order_by: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the field to order the results by. Prefix a field name\nwith `-` to reverse the sort order.\n\n*New in version 2.1.0*\n',
      ),
    ),
  ),
  page_limit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 100),
    v.description('The numbers of items to return.'),
  ),
  page_offset: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The number of items to skip before starting to collect the result set.'),
    ),
  ),
  start_date_gte: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte key to receive only the selected period.\n',
      ),
    ),
  ),
  start_date_lte: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period\n',
      ),
    ),
  ),
  states: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Return objects with specific states.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
      ),
    ),
  ),
})

export type ListDagRunsForm = v.InferOutput<typeof ListDagRunsFormSchema>

export const TaskStateSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "Task state.\n\n*Changed in version 2.0.2*&#58; 'removed' is added as a possible value.\n\n*Changed in version 2.2.0*&#58; 'deferred' is added as a possible value.\n\n*Changed in version 2.4.0*&#58; 'sensing' state has been removed.\n*Changed in version 2.4.2*&#58; 'restarting' is added as a possible value\n",
  ),
)

export type TaskState = v.InferOutput<typeof TaskStateSchema>

export const ListTaskInstanceFormSchema = v.partial(
  v.object({
    dag_ids: v.pipe(
      v.array(v.string()),
      v.description(
        'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
      ),
    ),
    duration_gte: v.pipe(
      v.number(),
      v.description(
        'Returns objects greater than or equal to the specified values.\n\nThis can be combined with duration_lte parameter to receive only the selected period.\n',
      ),
    ),
    duration_lte: v.pipe(
      v.number(),
      v.description(
        'Returns objects less than or equal to the specified values.\n\nThis can be combined with duration_gte parameter to receive only the selected range.\n',
      ),
    ),
    end_date_gte: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
      ),
    ),
    end_date_lte: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
      ),
    ),
    execution_date_gte: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte parameter to receive only the selected period.\n',
      ),
    ),
    execution_date_lte: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte parameter to receive only the selected period.\n',
      ),
    ),
    pool: v.pipe(
      v.array(v.string()),
      v.description(
        'The value can be repeated to retrieve multiple matching values (OR condition).',
      ),
    ),
    queue: v.pipe(
      v.array(v.string()),
      v.description(
        'The value can be repeated to retrieve multiple matching values (OR condition).',
      ),
    ),
    start_date_gte: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
      ),
    ),
    start_date_lte: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
      ),
    ),
    state: v.pipe(
      v.array(TaskStateSchema),
      v.description(
        'The value can be repeated to retrieve multiple matching values (OR condition).',
      ),
    ),
  }),
)

export type ListTaskInstanceForm = v.InferOutput<typeof ListTaskInstanceFormSchema>

export const PluginCollectionItemSchema = v.pipe(
  v.partial(
    v.object({
      appbuilder_menu_items: v.pipe(
        v.array(v.nullable(v.object({}))),
        v.description('The Flask Appbuilder menu items'),
      ),
      appbuilder_views: v.pipe(
        v.array(v.nullable(v.object({}))),
        v.description('The appuilder views'),
      ),
      executors: v.pipe(v.array(v.nullable(v.string())), v.description('The plugin executors')),
      flask_blueprints: v.pipe(
        v.array(v.nullable(v.object({}))),
        v.description('The flask blueprints'),
      ),
      global_operator_extra_links: v.pipe(
        v.array(v.nullable(v.object({}))),
        v.description('The global operator extra links'),
      ),
      hooks: v.pipe(v.array(v.nullable(v.string())), v.description('The plugin hooks')),
      macros: v.pipe(v.array(v.nullable(v.object({}))), v.description('The plugin macros')),
      name: v.pipe(v.string(), v.description('The name of the plugin')),
      operator_extra_links: v.pipe(
        v.array(v.nullable(v.object({}))),
        v.description('Operator extra links'),
      ),
      source: v.pipe(v.nullable(v.string()), v.description('The plugin source')),
    }),
  ),
  v.description('A plugin Item.\n\n*New in version 2.1.0*\n'),
)

export type PluginCollectionItem = v.InferOutput<typeof PluginCollectionItemSchema>

export const PluginCollectionSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ plugins: v.array(PluginCollectionItemSchema) })),
    CollectionInfoSchema,
  ]),
  v.description('A collection of plugin.\n\n*New in version 2.1.0*\n'),
)

export type PluginCollection = v.InferOutput<typeof PluginCollectionSchema>

export const PoolSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.nullable(v.string()),
        v.description('The description of the pool.\n\n*New in version 2.3.0*\n'),
      ),
      name: v.pipe(v.string(), v.description('The name of pool.')),
      occupied_slots: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of slots used by running/queued tasks at the moment.'),
        v.metadata({ readOnly: true }),
      ),
      open_slots: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of free slots at the moment.'),
        v.metadata({ readOnly: true }),
      ),
      queued_slots: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of slots used by queued tasks at the moment.'),
        v.metadata({ readOnly: true }),
      ),
      slots: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
        ),
      ),
      used_slots: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of slots used by running tasks at the moment.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The pool'),
)

export type Pool = v.InferOutput<typeof PoolSchema>

export const PoolCollectionSchema = v.pipe(
  v.intersect([v.partial(v.object({ pools: v.array(PoolSchema) })), CollectionInfoSchema]),
  v.description(
    "Collection of pools.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  ),
)

export type PoolCollection = v.InferOutput<typeof PoolCollectionSchema>

export const ProviderSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('The description of the provider.')),
      package_name: v.pipe(v.string(), v.description('The package name of the provider.')),
      version: v.pipe(v.string(), v.description('The version of the provider.')),
    }),
  ),
  v.description('The provider\n\n*New in version 2.1.0*\n'),
)

export type Provider = v.InferOutput<typeof ProviderSchema>

export const ProviderCollectionSchema = v.pipe(
  v.partial(v.object({ providers: v.array(ProviderSchema) })),
  v.description('Collection of providers.\n\n*New in version 2.1.0*\n'),
)

export type ProviderCollection = v.InferOutput<typeof ProviderCollectionSchema>

export const RoleSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.array(ActionResourceSchema),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          "The name of the role\n\n*Changed in version 2.3.0*&#58; A minimum character length requirement ('minLength') is added.\n",
        ),
      ),
    }),
  ),
  v.description('a role item.\n\n*New in version 2.1.0*\n'),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const RoleCollectionSchema = v.pipe(
  v.intersect([v.partial(v.object({ roles: v.array(RoleSchema) })), CollectionInfoSchema]),
  v.description('A collection of roles.\n\n*New in version 2.1.0*\n'),
)

export type RoleCollection = v.InferOutput<typeof RoleCollectionSchema>

export const SLAMissSchema = v.nullable(
  v.partial(
    v.object({
      dag_id: v.pipe(v.string(), v.description('The DAG ID.')),
      description: v.nullable(v.string()),
      email_sent: v.boolean(),
      execution_date: v.string(),
      notification_sent: v.boolean(),
      task_id: v.pipe(v.string(), v.description('The task ID.'), v.metadata({ readOnly: true })),
      timestamp: v.string(),
    }),
  ),
)

export type SLAMiss = v.InferOutput<typeof SLAMissSchema>

export const SetDagRunNoteSchema = v.partial(
  v.object({
    note: v.pipe(v.string(), v.description('Custom notes left by users for this Dag Run.')),
  }),
)

export type SetDagRunNote = v.InferOutput<typeof SetDagRunNoteSchema>

export const SetTaskInstanceNoteSchema = v.object({
  note: v.pipe(v.string(), v.description('The custom note to set for this Task Instance.')),
})

export type SetTaskInstanceNote = v.InferOutput<typeof SetTaskInstanceNoteSchema>

export const TriggerRuleSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "Trigger rule.\n\n*Changed in version 2.2.0*&#58; 'none_failed_min_one_success' is added as a possible value.\n",
  ),
)

export type TriggerRule = v.InferOutput<typeof TriggerRuleSchema>

export const WeightRuleSchema = v.pipe(
  v.picklist(['downstream', 'upstream', 'absolute']),
  v.description('Weight rule.'),
)

export type WeightRule = v.InferOutput<typeof WeightRuleSchema>

export const TaskSchema = v.pipe(
  v.partial(
    v.object({
      class_ref: ClassReferenceSchema,
      depends_on_past: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      downstream_task_ids: v.pipe(v.array(v.string()), v.metadata({ readOnly: true })),
      end_date: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      execution_timeout: v.nullable(TimeDeltaSchema),
      extra_links: v.pipe(
        v.array(v.partial(v.object({ class_ref: ClassReferenceSchema }))),
        v.metadata({ readOnly: true }),
      ),
      is_mapped: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      owner: v.pipe(v.string(), v.metadata({ readOnly: true })),
      pool: v.pipe(v.string(), v.metadata({ readOnly: true })),
      pool_slots: v.pipe(v.number(), v.metadata({ readOnly: true })),
      priority_weight: v.pipe(v.number(), v.metadata({ readOnly: true })),
      queue: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      retries: v.pipe(v.number(), v.metadata({ readOnly: true })),
      retry_delay: v.nullable(TimeDeltaSchema),
      retry_exponential_backoff: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      start_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      sub_dag: DAGSchema,
      task_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      template_fields: v.pipe(v.array(v.string()), v.metadata({ readOnly: true })),
      trigger_rule: TriggerRuleSchema,
      ui_color: ColorSchema,
      ui_fgcolor: ColorSchema,
      wait_for_downstream: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      weight_rule: WeightRuleSchema,
    }),
  ),
  v.description(
    'For details see:\n[airflow.models.BaseOperator](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.BaseOperator)\n',
  ),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TaskCollectionSchema = v.pipe(
  v.partial(v.object({ tasks: v.array(TaskSchema) })),
  v.description('Collection of tasks.'),
)

export type TaskCollection = v.InferOutput<typeof TaskCollectionSchema>

export const TriggerSchema = v.partial(
  v.object({
    classpath: v.string(),
    created_date: v.string(),
    id: v.pipe(v.number(), v.integer()),
    kwargs: v.string(),
    triggerer_id: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const TaskInstanceSchema = v.partial(
  v.object({
    dag_id: v.string(),
    dag_run_id: v.pipe(
      v.string(),
      v.description('The DagRun ID for this task instance\n\n*New in version 2.3.0*\n'),
    ),
    duration: v.nullable(v.number()),
    end_date: v.nullable(v.string()),
    execution_date: v.string(),
    executor_config: v.string(),
    hostname: v.string(),
    map_index: v.pipe(v.number(), v.integer()),
    max_tries: v.pipe(v.number(), v.integer()),
    note: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Contains manually entered notes by the user about the TaskInstance.\n\n*New in version 2.5.0*\n',
      ),
    ),
    operator: v.pipe(
      v.nullable(v.string()),
      v.description('*Changed in version 2.1.1*&#58; Field becomes nullable.\n'),
    ),
    pid: v.nullable(v.pipe(v.number(), v.integer())),
    pool: v.string(),
    pool_slots: v.pipe(v.number(), v.integer()),
    priority_weight: v.nullable(v.pipe(v.number(), v.integer())),
    queue: v.nullable(v.string()),
    queued_when: v.nullable(v.string()),
    rendered_fields: v.pipe(
      v.object({}),
      v.description('JSON object describing rendered fields.\n\n*New in version 2.3.0*\n'),
    ),
    sla_miss: v.nullable(SLAMissSchema),
    start_date: v.nullable(v.string()),
    state: v.nullable(TaskStateSchema),
    task_id: v.string(),
    trigger: v.nullable(TriggerSchema),
    triggerer_job: v.nullable(JobSchema),
    try_number: v.pipe(v.number(), v.integer()),
    unixname: v.string(),
  }),
)

export type TaskInstance = v.InferOutput<typeof TaskInstanceSchema>

export const TaskInstanceCollectionSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ task_instances: v.array(TaskInstanceSchema) })),
    CollectionInfoSchema,
  ]),
  v.description(
    "Collection of task instances.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  ),
)

export type TaskInstanceCollection = v.InferOutput<typeof TaskInstanceCollectionSchema>

export const TaskInstanceReferenceSchema = v.partial(
  v.object({
    dag_id: v.pipe(v.string(), v.description('The DAG ID.'), v.metadata({ readOnly: true })),
    dag_run_id: v.pipe(
      v.string(),
      v.description('The DAG run ID.'),
      v.metadata({ readOnly: true }),
    ),
    execution_date: v.pipe(v.string(), v.metadata({ readOnly: true })),
    task_id: v.pipe(v.string(), v.description('The task ID.'), v.metadata({ readOnly: true })),
  }),
)

export type TaskInstanceReference = v.InferOutput<typeof TaskInstanceReferenceSchema>

export const TaskInstanceReferenceCollectionSchema = v.partial(
  v.object({ task_instances: v.array(TaskInstanceReferenceSchema) }),
)

export type TaskInstanceReferenceCollection = v.InferOutput<
  typeof TaskInstanceReferenceCollectionSchema
>

export const UpdateDagRunStateSchema = v.pipe(
  v.partial(
    v.object({
      state: v.pipe(
        v.picklist(['success', 'failed', 'queued']),
        v.description('The state to set this DagRun'),
      ),
    }),
  ),
  v.description('Modify the state of a DAG run.\n\n*New in version 2.2.0*\n'),
)

export type UpdateDagRunState = v.InferOutput<typeof UpdateDagRunStateSchema>

export const UpdateTaskInstanceSchema = v.object({
  dry_run: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
    ),
  ),
  new_state: v.optional(
    v.pipe(v.picklist(['success', 'failed']), v.description('Expected new state.')),
  ),
})

export type UpdateTaskInstance = v.InferOutput<typeof UpdateTaskInstanceSchema>

export const UpdateTaskInstancesStateSchema = v.object({
  dag_run_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The task instance's DAG run ID. Either set this or execution_date but not both.\n\n*New in version 2.3.0*\n",
      ),
    ),
  ),
  dry_run: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be affected, but won't be modified in any way.\n",
    ),
  ),
  execution_date: v.optional(
    v.pipe(
      v.string(),
      v.description('The execution date. Either set this or dag_run_id but not both.'),
    ),
  ),
  include_downstream: v.optional(
    v.pipe(v.boolean(), v.description('If set to true, downstream tasks are also affected.')),
  ),
  include_future: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If set to True, also tasks from future DAG Runs are affected.'),
    ),
  ),
  include_past: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If set to True, also tasks from past DAG Runs are affected.'),
    ),
  ),
  include_upstream: v.optional(
    v.pipe(v.boolean(), v.description('If set to true, upstream tasks are also affected.')),
  ),
  new_state: v.optional(
    v.pipe(v.picklist(['success', 'failed']), v.description('Expected new state.')),
  ),
  task_id: v.optional(v.pipe(v.string(), v.description('The task ID.'))),
})

export type UpdateTaskInstancesState = v.InferOutput<typeof UpdateTaskInstancesStateSchema>

export const UserCollectionItemSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether the user is active'),
        v.metadata({ readOnly: true }),
      ),
      changed_on: v.pipe(
        v.nullable(v.string()),
        v.description('The date user was changed'),
        v.metadata({ readOnly: true }),
      ),
      created_on: v.pipe(
        v.nullable(v.string()),
        v.description('The date user was created'),
        v.metadata({ readOnly: true }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          "The user's email.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
        ),
      ),
      failed_login_count: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The number of times the login failed'),
        v.metadata({ readOnly: true }),
      ),
      first_name: v.pipe(
        v.string(),
        v.description(
          "The user's first name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
        ),
      ),
      last_login: v.pipe(
        v.nullable(v.string()),
        v.description('The last user login'),
        v.metadata({ readOnly: true }),
      ),
      last_name: v.pipe(
        v.string(),
        v.description(
          "The user's last name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
        ),
      ),
      login_count: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The login count'),
        v.metadata({ readOnly: true }),
      ),
      roles: v.pipe(
        v.array(v.nullable(v.partial(v.object({ name: v.string() })))),
        v.description(
          'User roles.\n\n*Changed in version 2.2.0*&#58; Field is no longer read-only.\n',
        ),
      ),
      username: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          "The username.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
        ),
      ),
    }),
  ),
  v.description('A user object.\n\n*New in version 2.1.0*\n'),
)

export type UserCollectionItem = v.InferOutput<typeof UserCollectionItemSchema>

export const UserSchema = v.pipe(
  v.intersect([
    UserCollectionItemSchema,
    v.partial(v.object({ password: v.pipe(v.string(), v.metadata({ writeOnly: true })) })),
  ]),
  v.description('A user object with sensitive data.\n\n*New in version 2.1.0*\n'),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserCollectionSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ users: v.array(UserCollectionItemSchema) })),
    CollectionInfoSchema,
  ]),
  v.description('Collection of users.\n\n*New in version 2.1.0*\n'),
)

export type UserCollection = v.InferOutput<typeof UserCollectionSchema>

export const VariableCollectionItemSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.nullable(v.string()),
        v.description('The description of the variable.\n\n*New in version 2.4.0*\n'),
      ),
      key: v.string(),
    }),
  ),
  v.description(
    'XCom entry collection item.\nThe value field are only available when retrieving a single object due to the sensitivity of this data.',
  ),
)

export type VariableCollectionItem = v.InferOutput<typeof VariableCollectionItemSchema>

export const VariableSchema = v.pipe(
  v.intersect([VariableCollectionItemSchema, v.partial(v.object({ value: v.string() }))]),
  v.description('Full representation of Variable'),
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const VariableCollectionSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ variables: v.array(VariableCollectionItemSchema) })),
    CollectionInfoSchema,
  ]),
  v.description(
    "Collection of variables.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  ),
)

export type VariableCollection = v.InferOutput<typeof VariableCollectionSchema>

export const VersionInfoSchema = v.pipe(
  v.partial(
    v.object({
      git_version: v.pipe(
        v.nullable(v.string()),
        v.description('The git version (including git commit hash)'),
      ),
      version: v.pipe(v.string(), v.description('The version of Airflow')),
    }),
  ),
  v.description('Version information.'),
)

export type VersionInfo = v.InferOutput<typeof VersionInfoSchema>

export const XComCollectionItemSchema = v.pipe(
  v.partial(
    v.object({
      dag_id: v.string(),
      execution_date: v.string(),
      key: v.string(),
      task_id: v.string(),
      timestamp: v.string(),
    }),
  ),
  v.description(
    'XCom entry collection item.\n\nThe value field is only available when reading a single object due to the size of the value.\n',
  ),
)

export type XComCollectionItem = v.InferOutput<typeof XComCollectionItemSchema>

export const XComSchema = v.pipe(
  v.intersect([
    XComCollectionItemSchema,
    v.partial(v.object({ value: v.pipe(v.string(), v.description('The value')) })),
  ]),
  v.description('Full representations of XCom entry.'),
)

export type XCom = v.InferOutput<typeof XComSchema>

export const XComCollectionSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ xcom_entries: v.array(XComCollectionItemSchema) })),
    CollectionInfoSchema,
  ]),
  v.description(
    "Collection of XCom entries.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  ),
)

export type XComCollection = v.InferOutput<typeof XComCollectionSchema>

export const ConnectionIDParamsSchema = v.string()
export const ContinuationTokenParamsSchema = v.string()
export const DAGIDParamsSchema = v.string()
export const DAGRunIDParamsSchema = v.string()
export const DatasetURIParamsSchema = v.string()
export const EventLogIDParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const FileTokenParamsSchema = v.string()
export const FilterDatasetIDParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const FilterDurationGTEParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const FilterDurationLTEParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const FilterEndDateGTEParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterEndDateLTEParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterExecutionDateGTEParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterExecutionDateLTEParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterMapIndexParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const FilterPoolParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const FilterQueueParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const FilterSourceDAGIDParamsSchema = v.string()
export const FilterSourceMapIndexParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const FilterSourceRunIDParamsSchema = v.string()
export const FilterSourceTaskIDParamsSchema = v.string()
export const FilterStartDateGTEParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterStartDateLTEParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterStateParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const FilterTagsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const FullContentParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ImportErrorIDParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const MapIndexParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const OnlyActiveParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const OrderByParamsSchema = v.string()
export const PageLimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
)
export const PageOffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const PoolNameParamsSchema = v.string()
export const RoleNameParamsSchema = v.string()
export const TaskIDParamsSchema = v.string()
export const TaskTryNumberParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const UpdateMaskParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const UsernameParamsSchema = v.string()
export const VariableKeyParamsSchema = v.string()
export const XComKeyParamsSchema = v.string()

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

export const getConfigHandler = defineHandler({ response: ConfigSchema })

export const getConnectionsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    order_by: v.optional(v.string()),
  }),
  response: ConnectionCollectionSchema,
})

export const postConnectionsHandler = defineHandler({
  json: ConnectionSchema,
  response: ConnectionSchema,
})

export const postConnectionsTestHandler = defineHandler({
  json: ConnectionSchema,
  response: ConnectionTestSchema,
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connection_id: v.string() }),
  response: ConnectionSchema,
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connection_id: v.string() }),
})

export const patchConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connection_id: v.string() }),
  query: v.partial(
    v.object({
      update_mask: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: ConnectionSchema,
  response: ConnectionSchema,
})

export const getDagSourcesFileTokenHandler = defineHandler({
  param: v.object({ file_token: v.string() }),
  response: v.partial(v.object({ content: v.string() })),
})

export const getDagWarningsHandler = defineHandler({
  query: v.object({
    dag_id: v.optional(v.string()),
    warning_type: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    order_by: v.optional(v.string()),
  }),
  response: DagWarningCollectionSchema,
})

export const getDagsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    order_by: v.optional(v.string()),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    only_active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    dag_id_pattern: v.optional(v.string()),
  }),
  response: DAGCollectionSchema,
})

export const patchDagsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    update_mask: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    only_active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    dag_id_pattern: v.string(),
  }),
  json: DAGSchema,
  response: DAGCollectionSchema,
})

export const getDagsDagIdHandler = defineHandler({
  param: v.object({ dag_id: v.string() }),
  response: DAGSchema,
})

export const deleteDagsDagIdHandler = defineHandler({ param: v.object({ dag_id: v.string() }) })

export const patchDagsDagIdHandler = defineHandler({
  param: v.object({ dag_id: v.string() }),
  query: v.partial(
    v.object({
      update_mask: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: DAGSchema,
  response: DAGSchema,
})

export const postDagsDagIdClearTaskInstancesHandler = defineHandler({
  param: v.object({ dag_id: v.string() }),
  json: ClearTaskInstancesSchema,
  response: TaskInstanceReferenceCollectionSchema,
})

export const getDagsDagIdDagRunsHandler = defineHandler({
  param: v.object({ dag_id: v.string() }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    execution_date_gte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    execution_date_lte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_date_gte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_date_lte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date_gte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date_lte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    order_by: v.optional(v.string()),
  }),
  response: DAGRunCollectionSchema,
})

export const postDagsDagIdDagRunsHandler = defineHandler({
  param: v.object({ dag_id: v.string() }),
  json: DAGRunSchema,
  response: DAGRunSchema,
})

export const getDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string() }),
  response: DAGRunSchema,
})

export const deleteDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string() }),
})

export const patchDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string() }),
  json: UpdateDagRunStateSchema,
  response: DAGRunSchema,
})

export const postDagsDagIdDagRunsDagRunIdClearHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string() }),
  json: ClearDagRunSchema,
  response: DAGRunSchema,
})

export const patchDagsDagIdDagRunsDagRunIdSetNoteHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string() }),
  json: SetDagRunNoteSchema,
  response: DAGRunSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string() }),
  query: v.object({
    execution_date_gte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    execution_date_lte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_date_gte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_date_lte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date_gte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date_lte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration_gte: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    duration_lte: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    pool: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    queue: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
  }),
  response: TaskInstanceCollectionSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string(), task_id: v.string() }),
  response: TaskInstanceSchema,
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string(), task_id: v.string() }),
  json: UpdateTaskInstanceSchema,
  response: TaskInstanceReferenceSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string(), task_id: v.string() }),
  response: ExtraLinkCollectionSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string(), task_id: v.string() }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    execution_date_gte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    execution_date_lte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_date_gte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_date_lte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date_gte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date_lte: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration_gte: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    duration_lte: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    pool: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    queue: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    order_by: v.optional(v.string()),
  }),
  response: TaskInstanceCollectionSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberHandler = defineHandler(
  {
    param: v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      task_try_number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    query: v.partial(
      v.object({
        full_content: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        map_index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        token: v.string(),
      }),
    ),
    response: v.partial(v.object({ content: v.string(), continuation_token: v.string() })),
  },
)

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNoteHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string(), task_id: v.string() }),
  json: SetTaskInstanceNoteSchema,
  response: TaskInstanceSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string(), task_id: v.string() }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
  }),
  response: XComCollectionSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      xcom_key: v.string(),
    }),
    query: v.object({
      deserialize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    response: XComSchema,
  })

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: v.object({
    dag_id: v.string(),
    dag_run_id: v.string(),
    task_id: v.string(),
    map_index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TaskInstanceSchema,
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: v.object({
    dag_id: v.string(),
    dag_run_id: v.string(),
    task_id: v.string(),
    map_index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: UpdateTaskInstanceSchema,
  response: TaskInstanceReferenceSchema,
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNoteHandler = defineHandler(
  {
    param: v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      map_index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    json: SetTaskInstanceNoteSchema,
    response: TaskInstanceSchema,
  },
)

export const getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsHandler = defineHandler({
  param: v.object({ dag_id: v.string(), dag_run_id: v.string() }),
  response: DatasetEventCollectionSchema,
})

export const getDagsDagIdDetailsHandler = defineHandler({
  param: v.object({ dag_id: v.string() }),
  response: DAGDetailSchema,
})

export const getDagsDagIdTasksHandler = defineHandler({
  param: v.object({ dag_id: v.string() }),
  query: v.partial(v.object({ order_by: v.string() })),
  response: TaskCollectionSchema,
})

export const getDagsDagIdTasksTaskIdHandler = defineHandler({
  param: v.object({ dag_id: v.string(), task_id: v.string() }),
  response: TaskSchema,
})

export const postDagsDagIdUpdateTaskInstancesStateHandler = defineHandler({
  param: v.object({ dag_id: v.string() }),
  json: UpdateTaskInstancesStateSchema,
  response: TaskInstanceReferenceCollectionSchema,
})

export const postDagsDagRunsListHandler = defineHandler({
  json: ListDagRunsFormSchema,
  response: DAGRunCollectionSchema,
})

export const postDagsDagRunsTaskInstancesListHandler = defineHandler({
  json: ListTaskInstanceFormSchema,
  response: TaskInstanceCollectionSchema,
})

export const getDatasetsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    order_by: v.optional(v.string()),
    uri_pattern: v.optional(v.string()),
  }),
  response: DatasetCollectionSchema,
})

export const getDatasetsEventsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    order_by: v.optional(v.string()),
    dataset_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    source_dag_id: v.optional(v.string()),
    source_task_id: v.optional(v.string()),
    source_run_id: v.optional(v.string()),
    source_map_index: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: DatasetEventCollectionSchema,
})

export const getDatasetsUriHandler = defineHandler({
  param: v.object({ uri: v.string() }),
  response: DatasetSchema,
})

export const getEventLogsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    order_by: v.optional(v.string()),
  }),
  response: EventLogCollectionSchema,
})

export const getEventLogsEventLogIdHandler = defineHandler({
  param: v.object({
    event_log_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EventLogSchema,
})

export const getHealthHandler = defineHandler({ response: HealthInfoSchema })

export const getImportErrorsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    order_by: v.optional(v.string()),
  }),
  response: ImportErrorCollectionSchema,
})

export const getImportErrorsImportErrorIdHandler = defineHandler({
  param: v.object({
    import_error_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ImportErrorSchema,
})

export const getPermissionsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
  }),
  response: ActionCollectionSchema,
})

export const getPluginsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
  }),
  response: PluginCollectionSchema,
})

export const getPoolsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    order_by: v.optional(v.string()),
  }),
  response: PoolCollectionSchema,
})

export const postPoolsHandler = defineHandler({ json: PoolSchema, response: PoolSchema })

export const getPoolsPoolNameHandler = defineHandler({
  param: v.object({ pool_name: v.string() }),
  response: PoolSchema,
})

export const deletePoolsPoolNameHandler = defineHandler({
  param: v.object({ pool_name: v.string() }),
})

export const patchPoolsPoolNameHandler = defineHandler({
  param: v.object({ pool_name: v.string() }),
  query: v.partial(
    v.object({
      update_mask: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: PoolSchema,
  response: PoolSchema,
})

export const getProvidersHandler = defineHandler({
  response: v.intersect([ProviderCollectionSchema, CollectionInfoSchema]),
})

export const getRolesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    order_by: v.optional(v.string()),
  }),
  response: RoleCollectionSchema,
})

export const postRolesHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

export const getRolesRoleNameHandler = defineHandler({
  param: v.object({ role_name: v.string() }),
  response: RoleSchema,
})

export const deleteRolesRoleNameHandler = defineHandler({
  param: v.object({ role_name: v.string() }),
})

export const patchRolesRoleNameHandler = defineHandler({
  param: v.object({ role_name: v.string() }),
  query: v.partial(
    v.object({
      update_mask: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: RoleSchema,
  response: RoleSchema,
})

export const getUsersHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    order_by: v.optional(v.string()),
  }),
  response: UserCollectionSchema,
})

export const postUsersHandler = defineHandler({ json: UserSchema, response: UserSchema })

export const getUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: UserCollectionItemSchema,
})

export const deleteUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
})

export const patchUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      update_mask: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: UserSchema,
  response: RoleSchema,
})

export const getVariablesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    order_by: v.optional(v.string()),
  }),
  response: VariableCollectionSchema,
})

export const postVariablesHandler = defineHandler({
  json: VariableSchema,
  response: VariableSchema,
})

export const getVariablesVariableKeyHandler = defineHandler({
  param: v.object({ variable_key: v.string() }),
  response: VariableSchema,
})

export const deleteVariablesVariableKeyHandler = defineHandler({
  param: v.object({ variable_key: v.string() }),
})

export const patchVariablesVariableKeyHandler = defineHandler({
  param: v.object({ variable_key: v.string() }),
  query: v.partial(
    v.object({
      update_mask: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: VariableSchema,
  response: VariableSchema,
})

export const getVersionHandler = defineHandler({ response: VersionInfoSchema })
