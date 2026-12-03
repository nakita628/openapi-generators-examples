import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the permission "action"' }),
  ),
}).annotate({ description: 'An action Item.\n\n*New in version 2.1.0*\n' })

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const CollectionInfoSchema = Schema.Struct({
  total_entries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Count of objects in the current result set.',
    }),
  ),
}).annotate({ description: 'Metadata about collection.' })

export type CollectionInfo = Schema.Schema.Type<typeof CollectionInfoSchema>

export const ActionCollectionSchema = (() => {
  const M0 = Schema.Struct({ actions: Schema.optionalKey(Schema.Array(ActionSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({ description: 'A collection of actions.\n\n*New in version 2.1.0*\n' })

export type ActionCollection = Schema.Schema.Type<typeof ActionCollectionSchema>

export const ResourceSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the resource' })),
}).annotate({
  description: 'A resource on which permissions are granted.\n\n*New in version 2.1.0*\n',
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const ActionResourceSchema = Schema.Struct({
  action: Schema.optionalKey(ActionSchema.annotate({ description: 'The permission action' })),
  resource: Schema.optionalKey(ResourceSchema.annotate({ description: 'The permission resource' })),
}).annotate({ description: 'The Action-Resource item.\n\n*New in version 2.1.0*\n' })

export type ActionResource = Schema.Schema.Type<typeof ActionResourceSchema>

export const DagStateSchema = Schema.Literals(['queued', 'running', 'success', 'failed']).annotate({
  description:
    "DAG State.\n\n*Changed in version 2.1.3*&#58; 'queued' is added as a possible value.\n",
})

export type DagState = Schema.Schema.Type<typeof DagStateSchema>

export const BasicDAGRunSchema = Schema.Struct({
  dag_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  data_interval_end: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  data_interval_start: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  logical_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
    }),
  ),
  run_id: Schema.optionalKey(Schema.String.annotate({ description: 'Run ID.\n' })),
  start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(DagStateSchema.annotate({ readOnly: true })),
})

export type BasicDAGRun = Schema.Schema.Type<typeof BasicDAGRunSchema>

export const ClassReferenceSchema = Schema.Struct({
  class_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  module_path: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ description: 'Class reference' })

export type ClassReference = Schema.Schema.Type<typeof ClassReferenceSchema>

export const ClearDagRunSchema = Schema.Struct({
  dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
  }),
})

export type ClearDagRun = Schema.Schema.Type<typeof ClearDagRunSchema>

export const ClearTaskInstancesSchema = Schema.Struct({
  dag_run_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The DagRun ID for this task instance' }),
  ),
  dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
  }),
  end_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The maximum execution date to clear.' }),
  ),
  include_downstream: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'If set to true, downstream tasks are also affected.' }),
  include_future: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If set to True, also tasks from future DAG Runs are affected.',
  }),
  include_parentdag: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Clear tasks in the parent dag of the subdag.' }),
  ),
  include_past: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If set to True, also tasks from past DAG Runs are affected.',
  }),
  include_subdags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Clear tasks in subdags and clear external tasks indicated by ExternalTaskMarker.',
    }),
  ),
  include_upstream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'If set to true, upstream tasks are also affected.' },
  ),
  only_failed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Only clear failed tasks.',
  }),
  only_running: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Only clear running tasks.',
  }),
  reset_dag_runs: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Set state of DAG runs to RUNNING.' }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The minimum execution date to clear.' }),
  ),
  task_ids: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'A list of task ids to clear.\n\n*New in version 2.1.0*\n' }),
  ),
})

export type ClearTaskInstances = Schema.Schema.Type<typeof ClearTaskInstancesSchema>

export const ColorSchema = Schema.String.check(Schema.isPattern(/^#[a-fA-F0-9]{3,6}$/)).annotate({
  description: 'Color in hexadecimal notation.',
})

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const ConfigOptionSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  value: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ description: 'The option of configuration.' })

export type ConfigOption = Schema.Schema.Type<typeof ConfigOptionSchema>

export const ConfigSectionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  options: Schema.optionalKey(Schema.Array(ConfigOptionSchema)),
}).annotate({ description: 'The section of configuration.' })

export type ConfigSection = Schema.Schema.Type<typeof ConfigSectionSchema>

export const ConfigSchema = Schema.Struct({
  sections: Schema.optionalKey(Schema.Array(ConfigSectionSchema)),
}).annotate({ description: 'The configuration.' })

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const ConnectionCollectionItemSchema = Schema.Struct({
  conn_type: Schema.optionalKey(Schema.String.annotate({ description: 'The connection type.' })),
  connection_id: Schema.optionalKey(Schema.String.annotate({ description: 'The connection ID.' })),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The description of the connection.' }),
  ),
  host: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Host of the connection.' }),
  ),
  login: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Login of the connection.' }),
  ),
  port: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Port of the connection.',
    }),
  ),
  schema: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Schema of the connection.' }),
  ),
}).annotate({
  description:
    'Connection collection item.\nThe password and extra fields are only available when retrieving a single object due to the sensitivity of this data.\n',
})

export type ConnectionCollectionItem = Schema.Schema.Type<typeof ConnectionCollectionItemSchema>

export const ConnectionSchema = (() => {
  const M0 = ConnectionCollectionItemSchema
  const M1 = Schema.Struct({
    extra: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Other values that cannot be put into another field, e.g. RSA keys.',
      }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({ description: 'Password of the connection.', writeOnly: true }),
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
})().annotate({ description: 'Full representation of the connection.' })

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const ConnectionCollectionSchema = (() => {
  const M0 = Schema.Struct({
    connections: Schema.optionalKey(Schema.Array(ConnectionCollectionItemSchema)),
  })
  const M1 = CollectionInfoSchema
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
})().annotate({
  description:
    "Collection of connections.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
})

export type ConnectionCollection = Schema.Schema.Type<typeof ConnectionCollectionSchema>

export const ConnectionTestSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The success or failure message of the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The status of the request.' }),
  ),
}).annotate({ description: 'Connection test results.\n\n*New in version 2.2.0*\n' })

export type ConnectionTest = Schema.Schema.Type<typeof ConnectionTestSchema>

export const CronExpressionSchema = Schema.NullOr(
  Schema.Struct({ __type: Schema.String, value: Schema.String }),
).annotate({ description: 'Cron expression' })

export type CronExpression = Schema.Schema.Type<typeof CronExpressionSchema>

export const TimeDeltaSchema = Schema.Struct({
  __type: Schema.String,
  days: Schema.Number.check(Schema.isInt()),
  microseconds: Schema.Number.check(Schema.isInt()),
  seconds: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Time delta' })

export type TimeDelta = Schema.Schema.Type<typeof TimeDeltaSchema>

export const RelativeDeltaSchema = Schema.Struct({
  __type: Schema.String,
  day: Schema.Number.check(Schema.isInt()),
  days: Schema.Number.check(Schema.isInt()),
  hour: Schema.Number.check(Schema.isInt()),
  hours: Schema.Number.check(Schema.isInt()),
  leapdays: Schema.Number.check(Schema.isInt()),
  microsecond: Schema.Number.check(Schema.isInt()),
  microseconds: Schema.Number.check(Schema.isInt()),
  minute: Schema.Number.check(Schema.isInt()),
  minutes: Schema.Number.check(Schema.isInt()),
  month: Schema.Number.check(Schema.isInt()),
  months: Schema.Number.check(Schema.isInt()),
  second: Schema.Number.check(Schema.isInt()),
  seconds: Schema.Number.check(Schema.isInt()),
  year: Schema.Number.check(Schema.isInt()),
  years: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Relative delta' })

export type RelativeDelta = Schema.Schema.Type<typeof RelativeDeltaSchema>

export const ScheduleIntervalSchema = Schema.NullOr(
  Schema.Union([TimeDeltaSchema, RelativeDeltaSchema, CronExpressionSchema]),
).annotate({
  description:
    "Schedule interval. Defines how often DAG runs, this object gets added to your latest task instance's\nexecution_date to figure out the next schedule.\n",
  readOnly: true,
})

export type ScheduleInterval = Schema.Schema.Type<typeof ScheduleIntervalSchema>

export const TagSchema = Schema.Struct({ name: Schema.optionalKey(Schema.String) }).annotate({
  description: 'Tag',
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const DAGSchema = Schema.Struct({
  dag_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the DAG.', readOnly: true }),
  ),
  default_view: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
      readOnly: true,
    }),
  ),
  file_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
      readOnly: true,
    }),
  ),
  fileloc: Schema.optionalKey(
    Schema.String.annotate({ description: 'The absolute path to the file.', readOnly: true }),
  ),
  has_import_errors: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the DAG has import errors\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  has_task_concurrency_limits: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
      readOnly: true,
    }),
  ),
  is_paused: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether the DAG is paused.' }),
  ),
  is_subdag: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the DAG is SubDAG.', readOnly: true }),
  ),
  last_expired: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  last_parsed_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The last time the DAG was parsed.\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  last_pickled: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The last time the DAG was pickled.\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  max_active_runs: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  max_active_tasks: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  next_dagrun: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The logical date of the next dag run.\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  next_dagrun_create_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  next_dagrun_data_interval_end: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  next_dagrun_data_interval_start: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  owners: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
  pickle_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  root_dag_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
      readOnly: true,
    }),
  ),
  schedule_interval: Schema.optionalKey(ScheduleIntervalSchema),
  scheduler_lock: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(TagSchema)).annotate({
      description: 'List of tags.',
      readOnly: true,
    }),
  ),
  timetable_description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'DAG' })

export type DAG = Schema.Schema.Type<typeof DAGSchema>

export const DAGCollectionSchema = (() => {
  const M0 = Schema.Struct({ dags: Schema.optionalKey(Schema.Array(DAGSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({
  description:
    "Collection of DAGs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
})

export type DAGCollection = Schema.Schema.Type<typeof DAGCollectionSchema>

export const TimezoneSchema = Schema.String

export type Timezone = Schema.Schema.Type<typeof TimezoneSchema>

export const DAGDetailSchema = (() => {
  const M0 = DAGSchema
  const M1 = Schema.Struct({
    catchup: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    concurrency: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
    dag_run_timeout: Schema.optionalKey(Schema.NullOr(TimeDeltaSchema)),
    default_view: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    doc_md: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    end_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: "The DAG's end date.\n\n*New in version 2.3.0*.\n",
        readOnly: true,
      }),
    ),
    is_paused_upon_creation: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether the DAG is paused upon creation.\n\n*New in version 2.3.0*\n',
        readOnly: true,
      }),
    ),
    last_parsed: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The last time the DAG was parsed.\n\n*New in version 2.3.0*\n',
        readOnly: true,
      }),
    ),
    orientation: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    params: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'User-specified DAG params.\n\n*New in version 2.0.1*\n',
        readOnly: true,
      }),
    ),
    render_template_as_native_obj: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Whether to render templates as native Python objects.\n\n*New in version 2.3.0*\n',
        readOnly: true,
      }),
    ),
    start_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          "The DAG's start date.\n\n*Changed in version 2.0.1*&#58; Field becomes nullable.\n",
        readOnly: true,
      }),
    ),
    template_search_path: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'The template search path.\n\n*New in version 2.3.0*\n',
      }),
    ),
    timezone: Schema.optionalKey(TimezoneSchema),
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
})().annotate({
  description:
    'DAG details.\n\nFor details see:\n[airflow.models.DAG](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.DAG)\n',
})

export type DAGDetail = Schema.Schema.Type<typeof DAGDetailSchema>

export const DAGRunSchema = Schema.Struct({
  conf: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'JSON object describing additional configuration parameters.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n',
    }),
  ),
  dag_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  dag_run_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Run ID.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nIf not provided, a value will be generated based on execution_date.\n\nIf the specified dag_run_id is in use, the creation request fails with an ALREADY_EXISTS error.\n\nThis together with DAG_ID are a unique key.\n',
    }),
  ),
  data_interval_end: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  data_interval_start: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  execution_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "The execution date. This is the same as logical_date, kept for backwards compatibility.\nIf both this field and logical_date are provided but with different values, the request\nwill fail with an BAD_REQUEST error.\n\n*Changed in version 2.2.0*&#58; Field becomes nullable.\n\n*Deprecated since version 2.2.0*&#58; Use 'logical_date' instead.\n",
      jsonSchemaDeprecated: true,
    }),
  ),
  external_trigger: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    readOnly: true,
  }),
  last_scheduling_decision: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  logical_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
    }),
  ),
  note: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Contains manually entered notes by the user about the DagRun.\n\n*New in version 2.5.0*\n',
    }),
  ),
  run_type: Schema.optionalKey(
    Schema.Literals(['backfill', 'manual', 'scheduled', 'dataset_triggered']).annotate({
      readOnly: true,
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(DagStateSchema.annotate({ readOnly: true })),
})

export type DAGRun = Schema.Schema.Type<typeof DAGRunSchema>

export const DAGRunCollectionSchema = (() => {
  const M0 = Schema.Struct({ dag_runs: Schema.optionalKey(Schema.Array(DAGRunSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({
  description:
    "Collection of DAG runs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
})

export type DAGRunCollection = Schema.Schema.Type<typeof DAGRunCollectionSchema>

export const DagScheduleDatasetReferenceSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dataset reference creation time' }),
  ),
  dag_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The DAG ID that depends on the dataset.',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dataset reference update time' }),
  ),
}).annotate({
  description: 'A datasets reference to a downstream DAG.\n\n*New in version 2.4.0*\n',
})

export type DagScheduleDatasetReference = Schema.Schema.Type<
  typeof DagScheduleDatasetReferenceSchema
>

export const DagWarningSchema = Schema.Struct({
  dag_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dag_id.', readOnly: true }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message for the dag warning.', readOnly: true }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time when this warning was logged.',
      readOnly: true,
    }),
  ),
  warning_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The warning type for the dag warning.',
      readOnly: true,
    }),
  ),
})

export type DagWarning = Schema.Schema.Type<typeof DagWarningSchema>

export const DagWarningCollectionSchema = (() => {
  const M0 = Schema.Struct({ import_errors: Schema.optionalKey(Schema.Array(DagWarningSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({ description: 'Collection of DAG warnings.\n' })

export type DagWarningCollection = Schema.Schema.Type<typeof DagWarningCollectionSchema>

export const TaskOutletDatasetReferenceSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dataset creation time' }),
  ),
  dag_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The DAG ID that updates the dataset.' }),
  ),
  task_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The task ID that updates the dataset.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dataset update time' }),
  ),
}).annotate({
  description: 'A datasets reference to an upstream task.\n\n*New in version 2.4.0*\n',
})

export type TaskOutletDatasetReference = Schema.Schema.Type<typeof TaskOutletDatasetReferenceSchema>

export const DatasetSchema = Schema.Struct({
  consuming_dags: Schema.optionalKey(Schema.Array(DagScheduleDatasetReferenceSchema)),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dataset creation time' }),
  ),
  extra: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'The dataset extra' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The dataset id' }),
  ),
  producing_tasks: Schema.optionalKey(Schema.Array(TaskOutletDatasetReferenceSchema)),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dataset update time' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'The dataset uri' })),
}).annotate({ description: 'A dataset item.\n\n*New in version 2.4.0*\n' })

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const DatasetCollectionSchema = (() => {
  const M0 = Schema.Struct({ datasets: Schema.optionalKey(Schema.Array(DatasetSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({ description: 'A collection of datasets.\n\n*New in version 2.4.0*\n' })

export type DatasetCollection = Schema.Schema.Type<typeof DatasetCollectionSchema>

export const DatasetEventSchema = Schema.Struct({
  created_dagruns: Schema.optionalKey(Schema.Array(BasicDAGRunSchema)),
  dataset_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The dataset id' }),
  ),
  dataset_uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of the dataset' }),
  ),
  extra: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'The dataset event extra' }),
  ),
  source_dag_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The DAG ID that updated the dataset.' }),
  ),
  source_map_index: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The task map index that updated the dataset.',
    }),
  ),
  source_run_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The DAG run ID that updated the dataset.',
    }),
  ),
  source_task_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The task ID that updated the dataset.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dataset event creation time' }),
  ),
}).annotate({ description: 'A dataset event.\n\n*New in version 2.4.0*\n' })

export type DatasetEvent = Schema.Schema.Type<typeof DatasetEventSchema>

export const DatasetEventCollectionSchema = (() => {
  const M0 = Schema.Struct({ dataset_events: Schema.optionalKey(Schema.Array(DatasetEventSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({ description: 'A collection of dataset events.\n\n*New in version 2.4.0*\n' })

export type DatasetEventCollection = Schema.Schema.Type<typeof DatasetEventCollectionSchema>

export const ErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI reference that identifies the specific occurrence of the problem. It may or may\nnot yield further information if dereferenced.\n',
    }),
  ),
  status: Schema.Number.annotate({
    description:
      'The HTTP status code generated by the API server for this occurrence of the problem.',
  }),
  title: Schema.String.annotate({
    description: 'A short, human-readable summary of the problem type.',
  }),
  type: Schema.String.annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type. This specification\nencourages that, when dereferenced, it provide human-readable documentation for\nthe problem type.\n',
  }),
}).annotate({ description: '[RFC7807](https://tools.ietf.org/html/rfc7807) compliant response.\n' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const EventLogSchema = Schema.Struct({
  dag_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The DAG ID', readOnly: true }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({ description: 'A key describing the type of event.', readOnly: true }),
  ),
  event_log_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The event log ID',
      readOnly: true,
    }),
  ),
  execution_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'When the event was dispatched for an object having execution_date, the value of this field.\n',
      readOnly: true,
    }),
  ),
  extra: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Other information that was not included in the other fields, e.g. the complete CLI command.\n',
      readOnly: true,
    }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the user who triggered these events a.',
      readOnly: true,
    }),
  ),
  task_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The DAG ID', readOnly: true }),
  ),
  when: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when these events happened.', readOnly: true }),
  ),
}).annotate({ description: 'Log of user operations via CLI or Web UI.' })

export type EventLog = Schema.Schema.Type<typeof EventLogSchema>

export const EventLogCollectionSchema = (() => {
  const M0 = Schema.Struct({ event_logs: Schema.optionalKey(Schema.Array(EventLogSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({
  description:
    "Collection of event logs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
})

export type EventLogCollection = Schema.Schema.Type<typeof EventLogCollectionSchema>

export const ExtraLinkSchema = Schema.Struct({
  class_ref: Schema.optionalKey(ClassReferenceSchema),
  href: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ description: 'Additional links containing additional information about the task.' })

export type ExtraLink = Schema.Schema.Type<typeof ExtraLinkSchema>

export const ExtraLinkCollectionSchema = Schema.Struct({
  extra_links: Schema.optionalKey(Schema.Array(ExtraLinkSchema)),
}).annotate({ description: 'The collection of extra links.' })

export type ExtraLinkCollection = Schema.Schema.Type<typeof ExtraLinkCollectionSchema>

export const HealthStatusSchema = Schema.Literals(['healthy', 'unhealthy']).annotate({
  description: 'Health status',
})

export type HealthStatus = Schema.Schema.Type<typeof HealthStatusSchema>

export const MetadatabaseStatusSchema = Schema.Struct({
  status: Schema.optionalKey(HealthStatusSchema),
}).annotate({ description: 'The status of the metadatabase.' })

export type MetadatabaseStatus = Schema.Schema.Type<typeof MetadatabaseStatusSchema>

export const SchedulerStatusSchema = Schema.Struct({
  latest_scheduler_heartbeat: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The time the scheduler last do a heartbeat.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(HealthStatusSchema),
}).annotate({ description: 'The status and the latest scheduler heartbeat.' })

export type SchedulerStatus = Schema.Schema.Type<typeof SchedulerStatusSchema>

export const HealthInfoSchema = Schema.Struct({
  metadatabase: Schema.optionalKey(MetadatabaseStatusSchema),
  scheduler: Schema.optionalKey(SchedulerStatusSchema),
}).annotate({ description: 'Instance status information.' })

export type HealthInfo = Schema.Schema.Type<typeof HealthInfoSchema>

export const ImportErrorSchema = Schema.Struct({
  filename: Schema.optionalKey(
    Schema.String.annotate({ description: 'The filename', readOnly: true }),
  ),
  import_error_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The import error ID.',
      readOnly: true,
    }),
  ),
  stack_trace: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full stackstrace..', readOnly: true }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time when this error was created.',
      readOnly: true,
    }),
  ),
})

export type ImportError = Schema.Schema.Type<typeof ImportErrorSchema>

export const ImportErrorCollectionSchema = (() => {
  const M0 = Schema.Struct({ import_errors: Schema.optionalKey(Schema.Array(ImportErrorSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({
  description:
    "Collection of import errors.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
})

export type ImportErrorCollection = Schema.Schema.Type<typeof ImportErrorCollectionSchema>

export const JobSchema = Schema.Struct({
  dag_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  end_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  executor_class: Schema.optionalKey(Schema.NullOr(Schema.String)),
  hostname: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  job_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  latest_heartbeat: Schema.optionalKey(Schema.NullOr(Schema.String)),
  start_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  unixname: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Job = Schema.Schema.Type<typeof JobSchema>

export const ListDagRunsFormSchema = Schema.Struct({
  dag_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
  end_date_gte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with end_date_lte parameter to receive only the selected period.\n',
    }),
  ),
  end_date_lte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with end_date_gte parameter to receive only the selected period.\n',
    }),
  ),
  execution_date_gte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte key to receive only the selected period.\n',
    }),
  ),
  execution_date_lte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte key to receive only the selected period.\n',
    }),
  ),
  order_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the field to order the results by. Prefix a field name\nwith `-` to reverse the sort order.\n\n*New in version 2.1.0*\n',
    }),
  ),
  page_limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({ description: 'The numbers of items to return.' }),
  page_offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of items to skip before starting to collect the result set.',
    }),
  ),
  start_date_gte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte key to receive only the selected period.\n',
    }),
  ),
  start_date_lte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period\n',
    }),
  ),
  states: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Return objects with specific states.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
})

export type ListDagRunsForm = Schema.Schema.Type<typeof ListDagRunsFormSchema>

export const TaskStateSchema = Schema.Literals([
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
]).annotate({
  description:
    "Task state.\n\n*Changed in version 2.0.2*&#58; 'removed' is added as a possible value.\n\n*Changed in version 2.2.0*&#58; 'deferred' is added as a possible value.\n\n*Changed in version 2.4.0*&#58; 'sensing' state has been removed.\n*Changed in version 2.4.2*&#58; 'restarting' is added as a possible value\n",
})

export type TaskState = Schema.Schema.Type<typeof TaskStateSchema>

export const ListTaskInstanceFormSchema = Schema.Struct({
  dag_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
  duration_gte: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Returns objects greater than or equal to the specified values.\n\nThis can be combined with duration_lte parameter to receive only the selected period.\n',
    }),
  ),
  duration_lte: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Returns objects less than or equal to the specified values.\n\nThis can be combined with duration_gte parameter to receive only the selected range.\n',
    }),
  ),
  end_date_gte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
    }),
  ),
  end_date_lte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
    }),
  ),
  execution_date_gte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte parameter to receive only the selected period.\n',
    }),
  ),
  execution_date_lte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte parameter to receive only the selected period.\n',
    }),
  ),
  pool: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
  queue: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
  start_date_gte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
    }),
  ),
  start_date_lte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Array(TaskStateSchema).annotate({
      description: 'The value can be repeated to retrieve multiple matching values (OR condition).',
    }),
  ),
})

export type ListTaskInstanceForm = Schema.Schema.Type<typeof ListTaskInstanceFormSchema>

export const PluginCollectionItemSchema = Schema.Struct({
  appbuilder_menu_items: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.Struct({}))).annotate({
      description: 'The Flask Appbuilder menu items',
    }),
  ),
  appbuilder_views: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.Struct({}))).annotate({ description: 'The appuilder views' }),
  ),
  executors: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({ description: 'The plugin executors' }),
  ),
  flask_blueprints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.Struct({}))).annotate({
      description: 'The flask blueprints',
    }),
  ),
  global_operator_extra_links: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.Struct({}))).annotate({
      description: 'The global operator extra links',
    }),
  ),
  hooks: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({ description: 'The plugin hooks' }),
  ),
  macros: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.Struct({}))).annotate({ description: 'The plugin macros' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the plugin' })),
  operator_extra_links: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.Struct({}))).annotate({
      description: 'Operator extra links',
    }),
  ),
  source: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The plugin source' }),
  ),
}).annotate({ description: 'A plugin Item.\n\n*New in version 2.1.0*\n' })

export type PluginCollectionItem = Schema.Schema.Type<typeof PluginCollectionItemSchema>

export const PluginCollectionSchema = (() => {
  const M0 = Schema.Struct({
    plugins: Schema.optionalKey(Schema.Array(PluginCollectionItemSchema)),
  })
  const M1 = CollectionInfoSchema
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
})().annotate({ description: 'A collection of plugin.\n\n*New in version 2.1.0*\n' })

export type PluginCollection = Schema.Schema.Type<typeof PluginCollectionSchema>

export const PoolSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the pool.\n\n*New in version 2.3.0*\n',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of pool.' })),
  occupied_slots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of slots used by running/queued tasks at the moment.',
      readOnly: true,
    }),
  ),
  open_slots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of free slots at the moment.',
      readOnly: true,
    }),
  ),
  queued_slots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of slots used by queued tasks at the moment.',
      readOnly: true,
    }),
  ),
  slots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
    }),
  ),
  used_slots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of slots used by running tasks at the moment.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The pool' })

export type Pool = Schema.Schema.Type<typeof PoolSchema>

export const PoolCollectionSchema = (() => {
  const M0 = Schema.Struct({ pools: Schema.optionalKey(Schema.Array(PoolSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({
  description:
    "Collection of pools.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
})

export type PoolCollection = Schema.Schema.Type<typeof PoolCollectionSchema>

export const ProviderSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the provider.' }),
  ),
  package_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The package name of the provider.' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the provider.' }),
  ),
}).annotate({ description: 'The provider\n\n*New in version 2.1.0*\n' })

export type Provider = Schema.Schema.Type<typeof ProviderSchema>

export const ProviderCollectionSchema = Schema.Struct({
  providers: Schema.optionalKey(Schema.Array(ProviderSchema)),
}).annotate({ description: 'Collection of providers.\n\n*New in version 2.1.0*\n' })

export type ProviderCollection = Schema.Schema.Type<typeof ProviderCollectionSchema>

export const RoleSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(ActionResourceSchema)),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        "The name of the role\n\n*Changed in version 2.3.0*&#58; A minimum character length requirement ('minLength') is added.\n",
    }),
  ),
}).annotate({ description: 'a role item.\n\n*New in version 2.1.0*\n' })

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const RoleCollectionSchema = (() => {
  const M0 = Schema.Struct({ roles: Schema.optionalKey(Schema.Array(RoleSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({ description: 'A collection of roles.\n\n*New in version 2.1.0*\n' })

export type RoleCollection = Schema.Schema.Type<typeof RoleCollectionSchema>

export const SLAMissSchema = Schema.NullOr(
  Schema.Struct({
    dag_id: Schema.optionalKey(Schema.String.annotate({ description: 'The DAG ID.' })),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email_sent: Schema.optionalKey(Schema.Boolean),
    execution_date: Schema.optionalKey(Schema.String),
    notification_sent: Schema.optionalKey(Schema.Boolean),
    task_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The task ID.', readOnly: true }),
    ),
    timestamp: Schema.optionalKey(Schema.String),
  }),
)

export type SLAMiss = Schema.Schema.Type<typeof SLAMissSchema>

export const SetDagRunNoteSchema = Schema.Struct({
  note: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom notes left by users for this Dag Run.' }),
  ),
})

export type SetDagRunNote = Schema.Schema.Type<typeof SetDagRunNoteSchema>

export const SetTaskInstanceNoteSchema = Schema.Struct({
  note: Schema.String.annotate({ description: 'The custom note to set for this Task Instance.' }),
})

export type SetTaskInstanceNote = Schema.Schema.Type<typeof SetTaskInstanceNoteSchema>

export const TriggerRuleSchema = Schema.Literals([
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
]).annotate({
  description:
    "Trigger rule.\n\n*Changed in version 2.2.0*&#58; 'none_failed_min_one_success' is added as a possible value.\n",
})

export type TriggerRule = Schema.Schema.Type<typeof TriggerRuleSchema>

export const WeightRuleSchema = Schema.Literals(['downstream', 'upstream', 'absolute']).annotate({
  description: 'Weight rule.',
})

export type WeightRule = Schema.Schema.Type<typeof WeightRuleSchema>

export const TaskSchema = Schema.Struct({
  class_ref: Schema.optionalKey(ClassReferenceSchema),
  depends_on_past: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  downstream_task_ids: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
  end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  execution_timeout: Schema.optionalKey(Schema.NullOr(TimeDeltaSchema)),
  extra_links: Schema.optionalKey(
    Schema.Array(Schema.Struct({ class_ref: Schema.optionalKey(ClassReferenceSchema) })).annotate({
      readOnly: true,
    }),
  ),
  is_mapped: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  owner: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  pool: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  pool_slots: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  priority_weight: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  queue: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  retries: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  retry_delay: Schema.optionalKey(Schema.NullOr(TimeDeltaSchema)),
  retry_exponential_backoff: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  sub_dag: Schema.optionalKey(DAGSchema),
  task_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  template_fields: Schema.optionalKey(Schema.Array(Schema.String).annotate({ readOnly: true })),
  trigger_rule: Schema.optionalKey(TriggerRuleSchema),
  ui_color: Schema.optionalKey(ColorSchema),
  ui_fgcolor: Schema.optionalKey(ColorSchema),
  wait_for_downstream: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  weight_rule: Schema.optionalKey(WeightRuleSchema),
}).annotate({
  description:
    'For details see:\n[airflow.models.BaseOperator](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.BaseOperator)\n',
})

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const TaskCollectionSchema = Schema.Struct({
  tasks: Schema.optionalKey(Schema.Array(TaskSchema)),
}).annotate({ description: 'Collection of tasks.' })

export type TaskCollection = Schema.Schema.Type<typeof TaskCollectionSchema>

export const TriggerSchema = Schema.Struct({
  classpath: Schema.optionalKey(Schema.String),
  created_date: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  kwargs: Schema.optionalKey(Schema.String),
  triggerer_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Trigger = Schema.Schema.Type<typeof TriggerSchema>

export const TaskInstanceSchema = Schema.Struct({
  dag_id: Schema.optionalKey(Schema.String),
  dag_run_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The DagRun ID for this task instance\n\n*New in version 2.3.0*\n',
    }),
  ),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  end_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  execution_date: Schema.optionalKey(Schema.String),
  executor_config: Schema.optionalKey(Schema.String),
  hostname: Schema.optionalKey(Schema.String),
  map_index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  max_tries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  note: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Contains manually entered notes by the user about the TaskInstance.\n\n*New in version 2.5.0*\n',
    }),
  ),
  operator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '*Changed in version 2.1.1*&#58; Field becomes nullable.\n',
    }),
  ),
  pid: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  pool: Schema.optionalKey(Schema.String),
  pool_slots: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  priority_weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  queue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  queued_when: Schema.optionalKey(Schema.NullOr(Schema.String)),
  rendered_fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'JSON object describing rendered fields.\n\n*New in version 2.3.0*\n',
    }),
  ),
  sla_miss: Schema.optionalKey(Schema.NullOr(SLAMissSchema)),
  start_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  state: Schema.optionalKey(Schema.NullOr(TaskStateSchema)),
  task_id: Schema.optionalKey(Schema.String),
  trigger: Schema.optionalKey(Schema.NullOr(TriggerSchema)),
  triggerer_job: Schema.optionalKey(Schema.NullOr(JobSchema)),
  try_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  unixname: Schema.optionalKey(Schema.String),
})

export type TaskInstance = Schema.Schema.Type<typeof TaskInstanceSchema>

export const TaskInstanceCollectionSchema = (() => {
  const M0 = Schema.Struct({ task_instances: Schema.optionalKey(Schema.Array(TaskInstanceSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({
  description:
    "Collection of task instances.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
})

export type TaskInstanceCollection = Schema.Schema.Type<typeof TaskInstanceCollectionSchema>

export const TaskInstanceReferenceSchema = Schema.Struct({
  dag_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The DAG ID.', readOnly: true }),
  ),
  dag_run_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The DAG run ID.', readOnly: true }),
  ),
  execution_date: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  task_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The task ID.', readOnly: true }),
  ),
})

export type TaskInstanceReference = Schema.Schema.Type<typeof TaskInstanceReferenceSchema>

export const TaskInstanceReferenceCollectionSchema = Schema.Struct({
  task_instances: Schema.optionalKey(Schema.Array(TaskInstanceReferenceSchema)),
})

export type TaskInstanceReferenceCollection = Schema.Schema.Type<
  typeof TaskInstanceReferenceCollectionSchema
>

export const UpdateDagRunStateSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals(['success', 'failed', 'queued']).annotate({
      description: 'The state to set this DagRun',
    }),
  ),
}).annotate({ description: 'Modify the state of a DAG run.\n\n*New in version 2.2.0*\n' })

export type UpdateDagRunState = Schema.Schema.Type<typeof UpdateDagRunStateSchema>

export const UpdateTaskInstanceSchema = Schema.Struct({
  dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
  }),
  new_state: Schema.optionalKey(
    Schema.Literals(['success', 'failed']).annotate({ description: 'Expected new state.' }),
  ),
})

export type UpdateTaskInstance = Schema.Schema.Type<typeof UpdateTaskInstanceSchema>

export const UpdateTaskInstancesStateSchema = Schema.Struct({
  dag_run_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The task instance's DAG run ID. Either set this or execution_date but not both.\n\n*New in version 2.3.0*\n",
    }),
  ),
  dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be affected, but won't be modified in any way.\n",
  }),
  execution_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The execution date. Either set this or dag_run_id but not both.',
    }),
  ),
  include_downstream: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If set to true, downstream tasks are also affected.' }),
  ),
  include_future: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to True, also tasks from future DAG Runs are affected.',
    }),
  ),
  include_past: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to True, also tasks from past DAG Runs are affected.',
    }),
  ),
  include_upstream: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If set to true, upstream tasks are also affected.' }),
  ),
  new_state: Schema.optionalKey(
    Schema.Literals(['success', 'failed']).annotate({ description: 'Expected new state.' }),
  ),
  task_id: Schema.optionalKey(Schema.String.annotate({ description: 'The task ID.' })),
})

export type UpdateTaskInstancesState = Schema.Schema.Type<typeof UpdateTaskInstancesStateSchema>

export const UserCollectionItemSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the user is active',
      readOnly: true,
    }),
  ),
  changed_on: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date user was changed',
      readOnly: true,
    }),
  ),
  created_on: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date user was created',
      readOnly: true,
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        "The user's email.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
    }),
  ),
  failed_login_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The number of times the login failed',
      readOnly: true,
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user's first name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
    }),
  ),
  last_login: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The last user login', readOnly: true }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user's last name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
    }),
  ),
  login_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The login count',
      readOnly: true,
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ).annotate({
      description: 'User roles.\n\n*Changed in version 2.2.0*&#58; Field is no longer read-only.\n',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        "The username.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
    }),
  ),
}).annotate({ description: 'A user object.\n\n*New in version 2.1.0*\n' })

export type UserCollectionItem = Schema.Schema.Type<typeof UserCollectionItemSchema>

export const UserSchema = (() => {
  const M0 = UserCollectionItemSchema
  const M1 = Schema.Struct({
    password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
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
})().annotate({ description: 'A user object with sensitive data.\n\n*New in version 2.1.0*\n' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserCollectionSchema = (() => {
  const M0 = Schema.Struct({ users: Schema.optionalKey(Schema.Array(UserCollectionItemSchema)) })
  const M1 = CollectionInfoSchema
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
})().annotate({ description: 'Collection of users.\n\n*New in version 2.1.0*\n' })

export type UserCollection = Schema.Schema.Type<typeof UserCollectionSchema>

export const VariableCollectionItemSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the variable.\n\n*New in version 2.4.0*\n',
    }),
  ),
  key: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'XCom entry collection item.\nThe value field are only available when retrieving a single object due to the sensitivity of this data.',
})

export type VariableCollectionItem = Schema.Schema.Type<typeof VariableCollectionItemSchema>

export const VariableSchema = (() => {
  const M0 = VariableCollectionItemSchema
  const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.String) })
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
})().annotate({ description: 'Full representation of Variable' })

export type Variable = Schema.Schema.Type<typeof VariableSchema>

export const VariableCollectionSchema = (() => {
  const M0 = Schema.Struct({
    variables: Schema.optionalKey(Schema.Array(VariableCollectionItemSchema)),
  })
  const M1 = CollectionInfoSchema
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
})().annotate({
  description:
    "Collection of variables.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
})

export type VariableCollection = Schema.Schema.Type<typeof VariableCollectionSchema>

export const VersionInfoSchema = Schema.Struct({
  git_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The git version (including git commit hash)',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The version of Airflow' })),
}).annotate({ description: 'Version information.' })

export type VersionInfo = Schema.Schema.Type<typeof VersionInfoSchema>

export const XComCollectionItemSchema = Schema.Struct({
  dag_id: Schema.optionalKey(Schema.String),
  execution_date: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  task_id: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'XCom entry collection item.\n\nThe value field is only available when reading a single object due to the size of the value.\n',
})

export type XComCollectionItem = Schema.Schema.Type<typeof XComCollectionItemSchema>

export const XComSchema = (() => {
  const M0 = XComCollectionItemSchema
  const M1 = Schema.Struct({
    value: Schema.optionalKey(Schema.String.annotate({ description: 'The value' })),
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
})().annotate({ description: 'Full representations of XCom entry.' })

export type XCom = Schema.Schema.Type<typeof XComSchema>

export const XComCollectionSchema = (() => {
  const M0 = Schema.Struct({
    xcom_entries: Schema.optionalKey(Schema.Array(XComCollectionItemSchema)),
  })
  const M1 = CollectionInfoSchema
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
})().annotate({
  description:
    "Collection of XCom entries.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
})

export type XComCollection = Schema.Schema.Type<typeof XComCollectionSchema>

export const ConnectionIDParamsSchema = Schema.String
export const ContinuationTokenParamsSchema = Schema.String
export const DAGIDParamsSchema = Schema.String
export const DAGRunIDParamsSchema = Schema.String
export const DatasetURIParamsSchema = Schema.String
export const EventLogIDParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const FileTokenParamsSchema = Schema.String
export const FilterDatasetIDParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const FilterDurationGTEParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
).pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (input) => Number(input),
      encode: (output) => String(output),
    }),
  ),
)
export const FilterDurationLTEParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
).pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (input) => Number(input),
      encode: (output) => String(output),
    }),
  ),
)
export const FilterEndDateGTEParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterEndDateLTEParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterExecutionDateGTEParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterExecutionDateLTEParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterMapIndexParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const FilterPoolParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const FilterQueueParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const FilterSourceDAGIDParamsSchema = Schema.String
export const FilterSourceMapIndexParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const FilterSourceRunIDParamsSchema = Schema.String
export const FilterSourceTaskIDParamsSchema = Schema.String
export const FilterStartDateGTEParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterStartDateLTEParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterStateParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const FilterTagsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const FullContentParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const ImportErrorIDParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const MapIndexParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const OnlyActiveParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
export const OrderByParamsSchema = Schema.String
export const PageLimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const PageOffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
export const PoolNameParamsSchema = Schema.String
export const RoleNameParamsSchema = Schema.String
export const TaskIDParamsSchema = Schema.String
export const TaskTryNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const UpdateMaskParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const UsernameParamsSchema = Schema.String
export const VariableKeyParamsSchema = Schema.String
export const XComKeyParamsSchema = Schema.String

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

export const getConfigHandler = defineHandler({ response: Schema.toStandardSchemaV1(ConfigSchema) })

export const getConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      order_by: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionCollectionSchema),
})

export const postConnectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionSchema),
  response: Schema.toStandardSchemaV1(ConnectionSchema),
})

export const postConnectionsTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionSchema),
  response: Schema.toStandardSchemaV1(ConnectionTestSchema),
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ConnectionSchema),
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String })),
})

export const patchConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConnectionSchema),
  response: Schema.toStandardSchemaV1(ConnectionSchema),
})

export const getDagSourcesFileTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ content: Schema.optionalKey(Schema.String) }),
  ),
})

export const getDagWarningsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dag_id: Schema.optionalKey(Schema.String),
      warning_type: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      order_by: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DagWarningCollectionSchema),
})

export const getDagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      order_by: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      only_active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      dag_id_pattern: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DAGCollectionSchema),
})

export const patchDagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      only_active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      dag_id_pattern: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(DAGSchema),
  response: Schema.toStandardSchemaV1(DAGCollectionSchema),
})

export const getDagsDagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DAGSchema),
})

export const deleteDagsDagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
})

export const patchDagsDagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DAGSchema),
  response: Schema.toStandardSchemaV1(DAGSchema),
})

export const postDagsDagIdClearTaskInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ClearTaskInstancesSchema),
  response: Schema.toStandardSchemaV1(TaskInstanceReferenceCollectionSchema),
})

export const getDagsDagIdDagRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      execution_date_gte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      execution_date_lte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      start_date_gte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      start_date_lte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date_gte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date_lte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DAGRunCollectionSchema),
})

export const postDagsDagIdDagRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  json: Schema.toStandardSchemaV1(DAGRunSchema),
  response: Schema.toStandardSchemaV1(DAGRunSchema),
})

export const getDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DAGRunSchema),
})

export const deleteDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
})

export const patchDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateDagRunStateSchema),
  response: Schema.toStandardSchemaV1(DAGRunSchema),
})

export const postDagsDagIdDagRunsDagRunIdClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ClearDagRunSchema),
  response: Schema.toStandardSchemaV1(DAGRunSchema),
})

export const patchDagsDagIdDagRunsDagRunIdSetNoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SetDagRunNoteSchema),
  response: Schema.toStandardSchemaV1(DAGRunSchema),
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      execution_date_gte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      execution_date_lte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      start_date_gte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      start_date_lte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date_gte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date_lte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      duration_gte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      duration_lte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pool: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      queue: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskInstanceCollectionSchema),
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TaskInstanceSchema),
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTaskInstanceSchema),
  response: Schema.toStandardSchemaV1(TaskInstanceReferenceSchema),
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ExtraLinkCollectionSchema),
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      execution_date_gte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      execution_date_lte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      start_date_gte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      start_date_lte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date_gte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date_lte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      duration_gte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      duration_lte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pool: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      queue: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskInstanceCollectionSchema),
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        task_try_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        full_content: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        map_index: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        token: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        content: Schema.optionalKey(Schema.String),
        continuation_token: Schema.optionalKey(Schema.String),
      }),
    ),
  },
)

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SetTaskInstanceNoteSchema),
  response: Schema.toStandardSchemaV1(TaskInstanceSchema),
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(XComCollectionSchema),
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        xcom_key: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        deserialize: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
    response: Schema.toStandardSchemaV1(XComSchema),
  })

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dag_id: Schema.String,
      dag_run_id: Schema.String,
      task_id: Schema.String,
      map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskInstanceSchema),
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dag_id: Schema.String,
      dag_run_id: Schema.String,
      task_id: Schema.String,
      map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTaskInstanceSchema),
  response: Schema.toStandardSchemaV1(TaskInstanceReferenceSchema),
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNoteHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    json: Schema.toStandardSchemaV1(SetTaskInstanceNoteSchema),
    response: Schema.toStandardSchemaV1(TaskInstanceSchema),
  },
)

export const getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DatasetEventCollectionSchema),
})

export const getDagsDagIdDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DAGDetailSchema),
})

export const getDagsDagIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ order_by: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(TaskCollectionSchema),
})

export const getDagsDagIdTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, task_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const postDagsDagIdUpdateTaskInstancesStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateTaskInstancesStateSchema),
  response: Schema.toStandardSchemaV1(TaskInstanceReferenceCollectionSchema),
})

export const postDagsDagRunsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ListDagRunsFormSchema),
  response: Schema.toStandardSchemaV1(DAGRunCollectionSchema),
})

export const postDagsDagRunsTaskInstancesListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ListTaskInstanceFormSchema),
  response: Schema.toStandardSchemaV1(TaskInstanceCollectionSchema),
})

export const getDatasetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      order_by: Schema.optionalKey(Schema.String),
      uri_pattern: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetCollectionSchema),
})

export const getDatasetsEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      order_by: Schema.optionalKey(Schema.String),
      dataset_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      source_dag_id: Schema.optionalKey(Schema.String),
      source_task_id: Schema.optionalKey(Schema.String),
      source_run_id: Schema.optionalKey(Schema.String),
      source_map_index: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetEventCollectionSchema),
})

export const getDatasetsUriHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String })),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getEventLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      order_by: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventLogCollectionSchema),
})

export const getEventLogsEventLogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_log_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventLogSchema),
})

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthInfoSchema),
})

export const getImportErrorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      order_by: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImportErrorCollectionSchema),
})

export const getImportErrorsImportErrorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      import_error_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImportErrorSchema),
})

export const getPermissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionCollectionSchema),
})

export const getPluginsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PluginCollectionSchema),
})

export const getPoolsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      order_by: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PoolCollectionSchema),
})

export const postPoolsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PoolSchema),
  response: Schema.toStandardSchemaV1(PoolSchema),
})

export const getPoolsPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })),
  response: Schema.toStandardSchemaV1(PoolSchema),
})

export const deletePoolsPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })),
})

export const patchPoolsPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PoolSchema),
  response: Schema.toStandardSchemaV1(PoolSchema),
})

export const getProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ProviderCollectionSchema
      const M1 = CollectionInfoSchema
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
    })(),
  ),
})

export const getRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      order_by: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleCollectionSchema),
})

export const postRolesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RoleSchema),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const getRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ role_name: Schema.String })),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const deleteRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ role_name: Schema.String })),
})

export const patchRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ role_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RoleSchema),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      order_by: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserCollectionSchema),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(UserCollectionItemSchema),
})

export const deleteUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
})

export const patchUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const getVariablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      order_by: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VariableCollectionSchema),
})

export const postVariablesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VariableSchema),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const getVariablesVariableKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variable_key: Schema.String })),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const deleteVariablesVariableKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variable_key: Schema.String })),
})

export const patchVariablesVariableKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variable_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VariableSchema),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const getVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VersionInfoSchema),
})
