import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActionSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the permission "action"' }).exactOptional(),
  })
  .meta({ description: 'An action Item.\n\n*New in version 2.1.0*\n' })

export type Action = z.infer<typeof ActionSchema>

export const CollectionInfoSchema = z
  .object({
    total_entries: z
      .int()
      .meta({ description: 'Count of objects in the current result set.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about collection.' })

export type CollectionInfo = z.infer<typeof CollectionInfoSchema>

export const ActionCollectionSchema = z
  .intersection(z.object({ actions: z.array(ActionSchema).exactOptional() }), CollectionInfoSchema)
  .meta({ description: 'A collection of actions.\n\n*New in version 2.1.0*\n' })

export type ActionCollection = z.infer<typeof ActionCollectionSchema>

export const ResourceSchema = z
  .object({ name: z.string().meta({ description: 'The name of the resource' }).exactOptional() })
  .meta({ description: 'A resource on which permissions are granted.\n\n*New in version 2.1.0*\n' })

export type Resource = z.infer<typeof ResourceSchema>

export const ActionResourceSchema = z
  .object({
    action: ActionSchema.meta({ description: 'The permission action' }).exactOptional(),
    resource: ResourceSchema.meta({ description: 'The permission resource' }).exactOptional(),
  })
  .meta({ description: 'The Action-Resource item.\n\n*New in version 2.1.0*\n' })

export type ActionResource = z.infer<typeof ActionResourceSchema>

export const DagStateSchema = z
  .enum(['queued', 'running', 'success', 'failed'])
  .meta({
    description:
      "DAG State.\n\n*Changed in version 2.1.3*&#58; 'queued' is added as a possible value.\n",
  })

export type DagState = z.infer<typeof DagStateSchema>

export const BasicDAGRunSchema = z.object({
  dag_id: z.string().meta({ readOnly: true }).exactOptional(),
  data_interval_end: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  data_interval_start: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  end_date: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  logical_date: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
    })
    .exactOptional(),
  run_id: z.string().meta({ description: 'Run ID.\n' }).exactOptional(),
  start_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
      readOnly: true,
    })
    .exactOptional(),
  state: DagStateSchema.meta({ readOnly: true }).exactOptional(),
})

export type BasicDAGRun = z.infer<typeof BasicDAGRunSchema>

export const ClassReferenceSchema = z
  .object({
    class_name: z.string().meta({ readOnly: true }).exactOptional(),
    module_path: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Class reference' })

export type ClassReference = z.infer<typeof ClassReferenceSchema>

export const ClearDagRunSchema = z.object({
  dry_run: z
    .boolean()
    .default(true)
    .meta({
      description:
        "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
    })
    .exactOptional(),
})

export type ClearDagRun = z.infer<typeof ClearDagRunSchema>

export const ClearTaskInstancesSchema = z.object({
  dag_run_id: z
    .string()
    .nullable()
    .meta({ description: 'The DagRun ID for this task instance' })
    .exactOptional(),
  dry_run: z
    .boolean()
    .default(true)
    .meta({
      description:
        "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
    })
    .exactOptional(),
  end_date: z
    .string()
    .meta({ description: 'The maximum execution date to clear.' })
    .exactOptional(),
  include_downstream: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to true, downstream tasks are also affected.' })
    .exactOptional(),
  include_future: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to True, also tasks from future DAG Runs are affected.' })
    .exactOptional(),
  include_parentdag: z
    .boolean()
    .meta({ description: 'Clear tasks in the parent dag of the subdag.' })
    .exactOptional(),
  include_past: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to True, also tasks from past DAG Runs are affected.' })
    .exactOptional(),
  include_subdags: z
    .boolean()
    .meta({
      description:
        'Clear tasks in subdags and clear external tasks indicated by ExternalTaskMarker.',
    })
    .exactOptional(),
  include_upstream: z
    .boolean()
    .default(false)
    .meta({ description: 'If set to true, upstream tasks are also affected.' })
    .exactOptional(),
  only_failed: z
    .boolean()
    .default(true)
    .meta({ description: 'Only clear failed tasks.' })
    .exactOptional(),
  only_running: z
    .boolean()
    .default(false)
    .meta({ description: 'Only clear running tasks.' })
    .exactOptional(),
  reset_dag_runs: z
    .boolean()
    .meta({ description: 'Set state of DAG runs to RUNNING.' })
    .exactOptional(),
  start_date: z
    .string()
    .meta({ description: 'The minimum execution date to clear.' })
    .exactOptional(),
  task_ids: z
    .array(z.string())
    .min(1)
    .meta({ description: 'A list of task ids to clear.\n\n*New in version 2.1.0*\n' })
    .exactOptional(),
})

export type ClearTaskInstances = z.infer<typeof ClearTaskInstancesSchema>

export const ColorSchema = z
  .string()
  .regex(/^#[a-fA-F0-9]{3,6}$/)
  .meta({ description: 'Color in hexadecimal notation.' })

export type Color = z.infer<typeof ColorSchema>

export const ConfigOptionSchema = z
  .object({
    key: z.string().meta({ readOnly: true }).exactOptional(),
    value: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'The option of configuration.' })

export type ConfigOption = z.infer<typeof ConfigOptionSchema>

export const ConfigSectionSchema = z
  .object({
    name: z.string().meta({ readOnly: true }).exactOptional(),
    options: z.array(ConfigOptionSchema).exactOptional(),
  })
  .meta({ description: 'The section of configuration.' })

export type ConfigSection = z.infer<typeof ConfigSectionSchema>

export const ConfigSchema = z
  .object({ sections: z.array(ConfigSectionSchema).exactOptional() })
  .meta({ description: 'The configuration.' })

export type Config = z.infer<typeof ConfigSchema>

export const ConnectionCollectionItemSchema = z
  .object({
    conn_type: z.string().meta({ description: 'The connection type.' }).exactOptional(),
    connection_id: z.string().meta({ description: 'The connection ID.' }).exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the connection.' })
      .exactOptional(),
    host: z.string().nullable().meta({ description: 'Host of the connection.' }).exactOptional(),
    login: z.string().nullable().meta({ description: 'Login of the connection.' }).exactOptional(),
    port: z.int().nullable().meta({ description: 'Port of the connection.' }).exactOptional(),
    schema: z
      .string()
      .nullable()
      .meta({ description: 'Schema of the connection.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Connection collection item.\nThe password and extra fields are only available when retrieving a single object due to the sensitivity of this data.\n',
  })

export type ConnectionCollectionItem = z.infer<typeof ConnectionCollectionItemSchema>

export const ConnectionSchema = z
  .intersection(
    ConnectionCollectionItemSchema,
    z.object({
      extra: z
        .string()
        .nullable()
        .meta({ description: 'Other values that cannot be put into another field, e.g. RSA keys.' })
        .exactOptional(),
      password: z
        .string()
        .meta({ description: 'Password of the connection.', writeOnly: true })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Full representation of the connection.' })

export type Connection = z.infer<typeof ConnectionSchema>

export const ConnectionCollectionSchema = z
  .intersection(
    z.object({ connections: z.array(ConnectionCollectionItemSchema).exactOptional() }),
    CollectionInfoSchema,
  )
  .meta({
    description:
      "Collection of connections.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  })

export type ConnectionCollection = z.infer<typeof ConnectionCollectionSchema>

export const ConnectionTestSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'The success or failure message of the request.' })
      .exactOptional(),
    status: z.boolean().meta({ description: 'The status of the request.' }).exactOptional(),
  })
  .meta({ description: 'Connection test results.\n\n*New in version 2.2.0*\n' })

export type ConnectionTest = z.infer<typeof ConnectionTestSchema>

export const CronExpressionSchema = z
  .object({ __type: z.string(), value: z.string() })
  .nullable()
  .meta({ description: 'Cron expression' })

export type CronExpression = z.infer<typeof CronExpressionSchema>

export const TimeDeltaSchema = z
  .object({ __type: z.string(), days: z.int(), microseconds: z.int(), seconds: z.int() })
  .meta({ description: 'Time delta' })

export type TimeDelta = z.infer<typeof TimeDeltaSchema>

export const RelativeDeltaSchema = z
  .object({
    __type: z.string(),
    day: z.int(),
    days: z.int(),
    hour: z.int(),
    hours: z.int(),
    leapdays: z.int(),
    microsecond: z.int(),
    microseconds: z.int(),
    minute: z.int(),
    minutes: z.int(),
    month: z.int(),
    months: z.int(),
    second: z.int(),
    seconds: z.int(),
    year: z.int(),
    years: z.int(),
  })
  .meta({ description: 'Relative delta' })

export type RelativeDelta = z.infer<typeof RelativeDeltaSchema>

export const ScheduleIntervalSchema = z
  .union([TimeDeltaSchema, RelativeDeltaSchema, CronExpressionSchema])
  .nullable()
  .meta({
    description:
      "Schedule interval. Defines how often DAG runs, this object gets added to your latest task instance's\nexecution_date to figure out the next schedule.\n",
    readOnly: true,
  })

export type ScheduleInterval = z.infer<typeof ScheduleIntervalSchema>

export const TagSchema = z.object({ name: z.string().exactOptional() }).meta({ description: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const DAGSchema = z
  .object({
    dag_id: z.string().meta({ description: 'The ID of the DAG.', readOnly: true }).exactOptional(),
    default_view: z
      .string()
      .nullable()
      .meta({
        description: 'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
        readOnly: true,
      })
      .exactOptional(),
    file_token: z
      .string()
      .meta({
        description:
          'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
        readOnly: true,
      })
      .exactOptional(),
    fileloc: z
      .string()
      .meta({ description: 'The absolute path to the file.', readOnly: true })
      .exactOptional(),
    has_import_errors: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether the DAG has import errors\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    has_task_concurrency_limits: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    is_active: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
        readOnly: true,
      })
      .exactOptional(),
    is_paused: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the DAG is paused.' })
      .exactOptional(),
    is_subdag: z
      .boolean()
      .meta({ description: 'Whether the DAG is SubDAG.', readOnly: true })
      .exactOptional(),
    last_expired: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    last_parsed_time: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The last time the DAG was parsed.\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    last_pickled: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The last time the DAG was pickled.\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    max_active_runs: z
      .int()
      .nullable()
      .meta({
        description: 'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    max_active_tasks: z
      .int()
      .nullable()
      .meta({
        description:
          'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    next_dagrun: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The logical date of the next dag run.\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    next_dagrun_create_after: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    next_dagrun_data_interval_end: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    next_dagrun_data_interval_start: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    owners: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
    pickle_id: z
      .string()
      .nullable()
      .meta({
        description: 'Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    root_dag_id: z
      .string()
      .nullable()
      .meta({
        description:
          'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
        readOnly: true,
      })
      .exactOptional(),
    schedule_interval: ScheduleIntervalSchema.exactOptional(),
    scheduler_lock: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .nullable()
      .meta({ description: 'List of tags.', readOnly: true })
      .exactOptional(),
    timetable_description: z
      .string()
      .nullable()
      .meta({
        description: 'Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'DAG' })

export type DAG = z.infer<typeof DAGSchema>

export const DAGCollectionSchema = z
  .intersection(z.object({ dags: z.array(DAGSchema).exactOptional() }), CollectionInfoSchema)
  .meta({
    description:
      "Collection of DAGs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  })

export type DAGCollection = z.infer<typeof DAGCollectionSchema>

export const TimezoneSchema = z.string()

export type Timezone = z.infer<typeof TimezoneSchema>

export const DAGDetailSchema = z
  .intersection(
    DAGSchema,
    z.object({
      catchup: z.boolean().meta({ readOnly: true }).exactOptional(),
      concurrency: z.number().meta({ readOnly: true }).exactOptional(),
      dag_run_timeout: TimeDeltaSchema.nullable().exactOptional(),
      default_view: z.string().meta({ readOnly: true }).exactOptional(),
      doc_md: z.string().nullable().meta({ readOnly: true }).exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: "The DAG's end date.\n\n*New in version 2.3.0*.\n", readOnly: true })
        .exactOptional(),
      is_paused_upon_creation: z
        .boolean()
        .nullable()
        .meta({
          description: 'Whether the DAG is paused upon creation.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        })
        .exactOptional(),
      last_parsed: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The last time the DAG was parsed.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        })
        .exactOptional(),
      orientation: z.string().meta({ readOnly: true }).exactOptional(),
      params: z
        .object({})
        .meta({
          description: 'User-specified DAG params.\n\n*New in version 2.0.1*\n',
          readOnly: true,
        })
        .exactOptional(),
      render_template_as_native_obj: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether to render templates as native Python objects.\n\n*New in version 2.3.0*\n',
          readOnly: true,
        })
        .exactOptional(),
      start_date: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            "The DAG's start date.\n\n*Changed in version 2.0.1*&#58; Field becomes nullable.\n",
          readOnly: true,
        })
        .exactOptional(),
      template_search_path: z
        .array(z.string())
        .nullable()
        .meta({ description: 'The template search path.\n\n*New in version 2.3.0*\n' })
        .exactOptional(),
      timezone: TimezoneSchema.exactOptional(),
    }),
  )
  .meta({
    description:
      'DAG details.\n\nFor details see:\n[airflow.models.DAG](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.DAG)\n',
  })

export type DAGDetail = z.infer<typeof DAGDetailSchema>

export const DAGRunSchema = z.object({
  conf: z
    .object({})
    .meta({
      description:
        'JSON object describing additional configuration parameters.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n',
    })
    .exactOptional(),
  dag_id: z.string().meta({ readOnly: true }).exactOptional(),
  dag_run_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Run ID.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nIf not provided, a value will be generated based on execution_date.\n\nIf the specified dag_run_id is in use, the creation request fails with an ALREADY_EXISTS error.\n\nThis together with DAG_ID are a unique key.\n',
    })
    .exactOptional(),
  data_interval_end: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  data_interval_start: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  end_date: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  execution_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        "The execution date. This is the same as logical_date, kept for backwards compatibility.\nIf both this field and logical_date are provided but with different values, the request\nwill fail with an BAD_REQUEST error.\n\n*Changed in version 2.2.0*&#58; Field becomes nullable.\n\n*Deprecated since version 2.2.0*&#58; Use 'logical_date' instead.\n",
      deprecated: true,
    })
    .exactOptional(),
  external_trigger: z.boolean().default(true).meta({ readOnly: true }).exactOptional(),
  last_scheduling_decision: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  logical_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
    })
    .exactOptional(),
  note: z
    .string()
    .nullable()
    .meta({
      description:
        'Contains manually entered notes by the user about the DagRun.\n\n*New in version 2.5.0*\n',
    })
    .exactOptional(),
  run_type: z
    .enum(['backfill', 'manual', 'scheduled', 'dataset_triggered'])
    .meta({ readOnly: true })
    .exactOptional(),
  start_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
      readOnly: true,
    })
    .exactOptional(),
  state: DagStateSchema.meta({ readOnly: true }).exactOptional(),
})

export type DAGRun = z.infer<typeof DAGRunSchema>

export const DAGRunCollectionSchema = z
  .intersection(z.object({ dag_runs: z.array(DAGRunSchema).exactOptional() }), CollectionInfoSchema)
  .meta({
    description:
      "Collection of DAG runs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  })

export type DAGRunCollection = z.infer<typeof DAGRunCollectionSchema>

export const DagScheduleDatasetReferenceSchema = z
  .object({
    created_at: z
      .string()
      .meta({ description: 'The dataset reference creation time' })
      .exactOptional(),
    dag_id: z
      .string()
      .nullable()
      .meta({ description: 'The DAG ID that depends on the dataset.' })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'The dataset reference update time' })
      .exactOptional(),
  })
  .meta({ description: 'A datasets reference to a downstream DAG.\n\n*New in version 2.4.0*\n' })

export type DagScheduleDatasetReference = z.infer<typeof DagScheduleDatasetReferenceSchema>

export const DagWarningSchema = z.object({
  dag_id: z.string().meta({ description: 'The dag_id.', readOnly: true }).exactOptional(),
  message: z
    .string()
    .meta({ description: 'The message for the dag warning.', readOnly: true })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({ description: 'The time when this warning was logged.', readOnly: true })
    .exactOptional(),
  warning_type: z
    .string()
    .meta({ description: 'The warning type for the dag warning.', readOnly: true })
    .exactOptional(),
})

export type DagWarning = z.infer<typeof DagWarningSchema>

export const DagWarningCollectionSchema = z
  .intersection(
    z.object({ import_errors: z.array(DagWarningSchema).exactOptional() }),
    CollectionInfoSchema,
  )
  .meta({ description: 'Collection of DAG warnings.\n' })

export type DagWarningCollection = z.infer<typeof DagWarningCollectionSchema>

export const TaskOutletDatasetReferenceSchema = z
  .object({
    created_at: z.string().meta({ description: 'The dataset creation time' }).exactOptional(),
    dag_id: z
      .string()
      .nullable()
      .meta({ description: 'The DAG ID that updates the dataset.' })
      .exactOptional(),
    task_id: z
      .string()
      .nullable()
      .meta({ description: 'The task ID that updates the dataset.' })
      .exactOptional(),
    updated_at: z.string().meta({ description: 'The dataset update time' }).exactOptional(),
  })
  .meta({ description: 'A datasets reference to an upstream task.\n\n*New in version 2.4.0*\n' })

export type TaskOutletDatasetReference = z.infer<typeof TaskOutletDatasetReferenceSchema>

export const DatasetSchema = z
  .object({
    consuming_dags: z.array(DagScheduleDatasetReferenceSchema).exactOptional(),
    created_at: z.string().meta({ description: 'The dataset creation time' }).exactOptional(),
    extra: z.object({}).nullable().meta({ description: 'The dataset extra' }).exactOptional(),
    id: z.int().meta({ description: 'The dataset id' }).exactOptional(),
    producing_tasks: z.array(TaskOutletDatasetReferenceSchema).exactOptional(),
    updated_at: z.string().meta({ description: 'The dataset update time' }).exactOptional(),
    uri: z.string().meta({ description: 'The dataset uri' }).exactOptional(),
  })
  .meta({ description: 'A dataset item.\n\n*New in version 2.4.0*\n' })

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetCollectionSchema = z
  .intersection(
    z.object({ datasets: z.array(DatasetSchema).exactOptional() }),
    CollectionInfoSchema,
  )
  .meta({ description: 'A collection of datasets.\n\n*New in version 2.4.0*\n' })

export type DatasetCollection = z.infer<typeof DatasetCollectionSchema>

export const DatasetEventSchema = z
  .object({
    created_dagruns: z.array(BasicDAGRunSchema).exactOptional(),
    dataset_id: z.int().meta({ description: 'The dataset id' }).exactOptional(),
    dataset_uri: z.string().meta({ description: 'The URI of the dataset' }).exactOptional(),
    extra: z.object({}).nullable().meta({ description: 'The dataset event extra' }).exactOptional(),
    source_dag_id: z
      .string()
      .nullable()
      .meta({ description: 'The DAG ID that updated the dataset.' })
      .exactOptional(),
    source_map_index: z
      .int()
      .nullable()
      .meta({ description: 'The task map index that updated the dataset.' })
      .exactOptional(),
    source_run_id: z
      .string()
      .nullable()
      .meta({ description: 'The DAG run ID that updated the dataset.' })
      .exactOptional(),
    source_task_id: z
      .string()
      .nullable()
      .meta({ description: 'The task ID that updated the dataset.' })
      .exactOptional(),
    timestamp: z.string().meta({ description: 'The dataset event creation time' }).exactOptional(),
  })
  .meta({ description: 'A dataset event.\n\n*New in version 2.4.0*\n' })

export type DatasetEvent = z.infer<typeof DatasetEventSchema>

export const DatasetEventCollectionSchema = z
  .intersection(
    z.object({ dataset_events: z.array(DatasetEventSchema).exactOptional() }),
    CollectionInfoSchema,
  )
  .meta({ description: 'A collection of dataset events.\n\n*New in version 2.4.0*\n' })

export type DatasetEventCollection = z.infer<typeof DatasetEventCollectionSchema>

export const ErrorSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({
        description:
          'A URI reference that identifies the specific occurrence of the problem. It may or may\nnot yield further information if dereferenced.\n',
      })
      .exactOptional(),
    status: z
      .number()
      .meta({
        description:
          'The HTTP status code generated by the API server for this occurrence of the problem.',
      }),
    title: z.string().meta({ description: 'A short, human-readable summary of the problem type.' }),
    type: z
      .string()
      .meta({
        description:
          'A URI reference [RFC3986] that identifies the problem type. This specification\nencourages that, when dereferenced, it provide human-readable documentation for\nthe problem type.\n',
      }),
  })
  .meta({ description: '[RFC7807](https://tools.ietf.org/html/rfc7807) compliant response.\n' })

export type Error = z.infer<typeof ErrorSchema>

export const EventLogSchema = z
  .object({
    dag_id: z
      .string()
      .nullable()
      .meta({ description: 'The DAG ID', readOnly: true })
      .exactOptional(),
    event: z
      .string()
      .meta({ description: 'A key describing the type of event.', readOnly: true })
      .exactOptional(),
    event_log_id: z.int().meta({ description: 'The event log ID', readOnly: true }).exactOptional(),
    execution_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When the event was dispatched for an object having execution_date, the value of this field.\n',
        readOnly: true,
      })
      .exactOptional(),
    extra: z
      .string()
      .nullable()
      .meta({
        description:
          'Other information that was not included in the other fields, e.g. the complete CLI command.\n',
        readOnly: true,
      })
      .exactOptional(),
    owner: z
      .string()
      .meta({ description: 'Name of the user who triggered these events a.', readOnly: true })
      .exactOptional(),
    task_id: z
      .string()
      .nullable()
      .meta({ description: 'The DAG ID', readOnly: true })
      .exactOptional(),
    when: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when these events happened.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Log of user operations via CLI or Web UI.' })

export type EventLog = z.infer<typeof EventLogSchema>

export const EventLogCollectionSchema = z
  .intersection(
    z.object({ event_logs: z.array(EventLogSchema).exactOptional() }),
    CollectionInfoSchema,
  )
  .meta({
    description:
      "Collection of event logs.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  })

export type EventLogCollection = z.infer<typeof EventLogCollectionSchema>

export const ExtraLinkSchema = z
  .object({
    class_ref: ClassReferenceSchema.exactOptional(),
    href: z.string().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Additional links containing additional information about the task.' })

export type ExtraLink = z.infer<typeof ExtraLinkSchema>

export const ExtraLinkCollectionSchema = z
  .object({ extra_links: z.array(ExtraLinkSchema).exactOptional() })
  .meta({ description: 'The collection of extra links.' })

export type ExtraLinkCollection = z.infer<typeof ExtraLinkCollectionSchema>

export const HealthStatusSchema = z
  .enum(['healthy', 'unhealthy'])
  .meta({ description: 'Health status' })

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const MetadatabaseStatusSchema = z
  .object({ status: HealthStatusSchema.exactOptional() })
  .meta({ description: 'The status of the metadatabase.' })

export type MetadatabaseStatus = z.infer<typeof MetadatabaseStatusSchema>

export const SchedulerStatusSchema = z
  .object({
    latest_scheduler_heartbeat: z
      .string()
      .nullable()
      .meta({ description: 'The time the scheduler last do a heartbeat.', readOnly: true })
      .exactOptional(),
    status: HealthStatusSchema.exactOptional(),
  })
  .meta({ description: 'The status and the latest scheduler heartbeat.' })

export type SchedulerStatus = z.infer<typeof SchedulerStatusSchema>

export const HealthInfoSchema = z
  .object({
    metadatabase: MetadatabaseStatusSchema.exactOptional(),
    scheduler: SchedulerStatusSchema.exactOptional(),
  })
  .meta({ description: 'Instance status information.' })

export type HealthInfo = z.infer<typeof HealthInfoSchema>

export const ImportErrorSchema = z.object({
  filename: z.string().meta({ description: 'The filename', readOnly: true }).exactOptional(),
  import_error_id: z
    .int()
    .meta({ description: 'The import error ID.', readOnly: true })
    .exactOptional(),
  stack_trace: z
    .string()
    .meta({ description: 'The full stackstrace..', readOnly: true })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({ description: 'The time when this error was created.', readOnly: true })
    .exactOptional(),
})

export type ImportError = z.infer<typeof ImportErrorSchema>

export const ImportErrorCollectionSchema = z
  .intersection(
    z.object({ import_errors: z.array(ImportErrorSchema).exactOptional() }),
    CollectionInfoSchema,
  )
  .meta({
    description:
      "Collection of import errors.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  })

export type ImportErrorCollection = z.infer<typeof ImportErrorCollectionSchema>

export const JobSchema = z.object({
  dag_id: z.string().nullable().exactOptional(),
  end_date: z.string().nullable().exactOptional(),
  executor_class: z.string().nullable().exactOptional(),
  hostname: z.string().nullable().exactOptional(),
  id: z.int().exactOptional(),
  job_type: z.string().nullable().exactOptional(),
  latest_heartbeat: z.string().nullable().exactOptional(),
  start_date: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  unixname: z.string().nullable().exactOptional(),
})

export type Job = z.infer<typeof JobSchema>

export const ListDagRunsFormSchema = z.object({
  dag_ids: z
    .array(z.string())
    .meta({
      description:
        'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
    })
    .exactOptional(),
  end_date_gte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with end_date_lte parameter to receive only the selected period.\n',
    })
    .exactOptional(),
  end_date_lte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with end_date_gte parameter to receive only the selected period.\n',
    })
    .exactOptional(),
  execution_date_gte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte key to receive only the selected period.\n',
    })
    .exactOptional(),
  execution_date_lte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte key to receive only the selected period.\n',
    })
    .exactOptional(),
  order_by: z
    .string()
    .meta({
      description:
        'The name of the field to order the results by. Prefix a field name\nwith `-` to reverse the sort order.\n\n*New in version 2.1.0*\n',
    })
    .exactOptional(),
  page_limit: z
    .int()
    .min(1)
    .default(100)
    .meta({ description: 'The numbers of items to return.' })
    .exactOptional(),
  page_offset: z
    .int()
    .min(0)
    .meta({ description: 'The number of items to skip before starting to collect the result set.' })
    .exactOptional(),
  start_date_gte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte key to receive only the selected period.\n',
    })
    .exactOptional(),
  start_date_lte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period\n',
    })
    .exactOptional(),
  states: z
    .array(z.string())
    .meta({
      description:
        'Return objects with specific states.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
    })
    .exactOptional(),
})

export type ListDagRunsForm = z.infer<typeof ListDagRunsFormSchema>

export const TaskStateSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "Task state.\n\n*Changed in version 2.0.2*&#58; 'removed' is added as a possible value.\n\n*Changed in version 2.2.0*&#58; 'deferred' is added as a possible value.\n\n*Changed in version 2.4.0*&#58; 'sensing' state has been removed.\n*Changed in version 2.4.2*&#58; 'restarting' is added as a possible value\n",
  })

export type TaskState = z.infer<typeof TaskStateSchema>

export const ListTaskInstanceFormSchema = z.object({
  dag_ids: z
    .array(z.string())
    .meta({
      description:
        'Return objects with specific DAG IDs.\nThe value can be repeated to retrieve multiple matching values (OR condition).',
    })
    .exactOptional(),
  duration_gte: z
    .number()
    .meta({
      description:
        'Returns objects greater than or equal to the specified values.\n\nThis can be combined with duration_lte parameter to receive only the selected period.\n',
    })
    .exactOptional(),
  duration_lte: z
    .number()
    .meta({
      description:
        'Returns objects less than or equal to the specified values.\n\nThis can be combined with duration_gte parameter to receive only the selected range.\n',
    })
    .exactOptional(),
  end_date_gte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
    })
    .exactOptional(),
  end_date_lte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
    })
    .exactOptional(),
  execution_date_gte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects greater or equal to the specified date.\n\nThis can be combined with execution_date_lte parameter to receive only the selected period.\n',
    })
    .exactOptional(),
  execution_date_lte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects less than or equal to the specified date.\n\nThis can be combined with execution_date_gte parameter to receive only the selected period.\n',
    })
    .exactOptional(),
  pool: z
    .array(z.string())
    .meta({
      description: 'The value can be repeated to retrieve multiple matching values (OR condition).',
    })
    .exactOptional(),
  queue: z
    .array(z.string())
    .meta({
      description: 'The value can be repeated to retrieve multiple matching values (OR condition).',
    })
    .exactOptional(),
  start_date_gte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects greater or equal the specified date.\n\nThis can be combined with start_date_lte parameter to receive only the selected period.\n',
    })
    .exactOptional(),
  start_date_lte: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Returns objects less or equal the specified date.\n\nThis can be combined with start_date_gte parameter to receive only the selected period.\n',
    })
    .exactOptional(),
  state: z
    .array(TaskStateSchema)
    .meta({
      description: 'The value can be repeated to retrieve multiple matching values (OR condition).',
    })
    .exactOptional(),
})

export type ListTaskInstanceForm = z.infer<typeof ListTaskInstanceFormSchema>

export const PluginCollectionItemSchema = z
  .object({
    appbuilder_menu_items: z
      .array(z.object({}).nullable())
      .meta({ description: 'The Flask Appbuilder menu items' })
      .exactOptional(),
    appbuilder_views: z
      .array(z.object({}).nullable())
      .meta({ description: 'The appuilder views' })
      .exactOptional(),
    executors: z
      .array(z.string().nullable())
      .meta({ description: 'The plugin executors' })
      .exactOptional(),
    flask_blueprints: z
      .array(z.object({}).nullable())
      .meta({ description: 'The flask blueprints' })
      .exactOptional(),
    global_operator_extra_links: z
      .array(z.object({}).nullable())
      .meta({ description: 'The global operator extra links' })
      .exactOptional(),
    hooks: z.array(z.string().nullable()).meta({ description: 'The plugin hooks' }).exactOptional(),
    macros: z
      .array(z.object({}).nullable())
      .meta({ description: 'The plugin macros' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the plugin' }).exactOptional(),
    operator_extra_links: z
      .array(z.object({}).nullable())
      .meta({ description: 'Operator extra links' })
      .exactOptional(),
    source: z.string().nullable().meta({ description: 'The plugin source' }).exactOptional(),
  })
  .meta({ description: 'A plugin Item.\n\n*New in version 2.1.0*\n' })

export type PluginCollectionItem = z.infer<typeof PluginCollectionItemSchema>

export const PluginCollectionSchema = z
  .intersection(
    z.object({ plugins: z.array(PluginCollectionItemSchema).exactOptional() }),
    CollectionInfoSchema,
  )
  .meta({ description: 'A collection of plugin.\n\n*New in version 2.1.0*\n' })

export type PluginCollection = z.infer<typeof PluginCollectionSchema>

export const PoolSchema = z
  .object({
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the pool.\n\n*New in version 2.3.0*\n' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of pool.' }).exactOptional(),
    occupied_slots: z
      .int()
      .meta({
        description: 'The number of slots used by running/queued tasks at the moment.',
        readOnly: true,
      })
      .exactOptional(),
    open_slots: z
      .int()
      .meta({ description: 'The number of free slots at the moment.', readOnly: true })
      .exactOptional(),
    queued_slots: z
      .int()
      .meta({
        description: 'The number of slots used by queued tasks at the moment.',
        readOnly: true,
      })
      .exactOptional(),
    slots: z
      .int()
      .meta({
        description:
          'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
      })
      .exactOptional(),
    used_slots: z
      .int()
      .meta({
        description: 'The number of slots used by running tasks at the moment.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The pool' })

export type Pool = z.infer<typeof PoolSchema>

export const PoolCollectionSchema = z
  .intersection(z.object({ pools: z.array(PoolSchema).exactOptional() }), CollectionInfoSchema)
  .meta({
    description:
      "Collection of pools.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  })

export type PoolCollection = z.infer<typeof PoolCollectionSchema>

export const ProviderSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description of the provider.' })
      .exactOptional(),
    package_name: z
      .string()
      .meta({ description: 'The package name of the provider.' })
      .exactOptional(),
    version: z.string().meta({ description: 'The version of the provider.' }).exactOptional(),
  })
  .meta({ description: 'The provider\n\n*New in version 2.1.0*\n' })

export type Provider = z.infer<typeof ProviderSchema>

export const ProviderCollectionSchema = z
  .object({ providers: z.array(ProviderSchema).exactOptional() })
  .meta({ description: 'Collection of providers.\n\n*New in version 2.1.0*\n' })

export type ProviderCollection = z.infer<typeof ProviderCollectionSchema>

export const RoleSchema = z
  .object({
    actions: z.array(ActionResourceSchema).exactOptional(),
    name: z
      .string()
      .min(1)
      .meta({
        description:
          "The name of the role\n\n*Changed in version 2.3.0*&#58; A minimum character length requirement ('minLength') is added.\n",
      })
      .exactOptional(),
  })
  .meta({ description: 'a role item.\n\n*New in version 2.1.0*\n' })

export type Role = z.infer<typeof RoleSchema>

export const RoleCollectionSchema = z
  .intersection(z.object({ roles: z.array(RoleSchema).exactOptional() }), CollectionInfoSchema)
  .meta({ description: 'A collection of roles.\n\n*New in version 2.1.0*\n' })

export type RoleCollection = z.infer<typeof RoleCollectionSchema>

export const SLAMissSchema = z
  .object({
    dag_id: z.string().meta({ description: 'The DAG ID.' }).exactOptional(),
    description: z.string().nullable().exactOptional(),
    email_sent: z.boolean().exactOptional(),
    execution_date: z.string().exactOptional(),
    notification_sent: z.boolean().exactOptional(),
    task_id: z.string().meta({ description: 'The task ID.', readOnly: true }).exactOptional(),
    timestamp: z.string().exactOptional(),
  })
  .nullable()

export type SLAMiss = z.infer<typeof SLAMissSchema>

export const SetDagRunNoteSchema = z.object({
  note: z
    .string()
    .meta({ description: 'Custom notes left by users for this Dag Run.' })
    .exactOptional(),
})

export type SetDagRunNote = z.infer<typeof SetDagRunNoteSchema>

export const SetTaskInstanceNoteSchema = z.object({
  note: z.string().meta({ description: 'The custom note to set for this Task Instance.' }),
})

export type SetTaskInstanceNote = z.infer<typeof SetTaskInstanceNoteSchema>

export const TriggerRuleSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "Trigger rule.\n\n*Changed in version 2.2.0*&#58; 'none_failed_min_one_success' is added as a possible value.\n",
  })

export type TriggerRule = z.infer<typeof TriggerRuleSchema>

export const WeightRuleSchema = z
  .enum(['downstream', 'upstream', 'absolute'])
  .meta({ description: 'Weight rule.' })

export type WeightRule = z.infer<typeof WeightRuleSchema>

export const TaskSchema = z
  .object({
    class_ref: ClassReferenceSchema.exactOptional(),
    depends_on_past: z.boolean().meta({ readOnly: true }).exactOptional(),
    downstream_task_ids: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
    end_date: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
    execution_timeout: TimeDeltaSchema.nullable().exactOptional(),
    extra_links: z
      .array(z.object({ class_ref: ClassReferenceSchema.exactOptional() }))
      .meta({ readOnly: true })
      .exactOptional(),
    is_mapped: z.boolean().meta({ readOnly: true }).exactOptional(),
    owner: z.string().meta({ readOnly: true }).exactOptional(),
    pool: z.string().meta({ readOnly: true }).exactOptional(),
    pool_slots: z.number().meta({ readOnly: true }).exactOptional(),
    priority_weight: z.number().meta({ readOnly: true }).exactOptional(),
    queue: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    retries: z.number().meta({ readOnly: true }).exactOptional(),
    retry_delay: TimeDeltaSchema.nullable().exactOptional(),
    retry_exponential_backoff: z.boolean().meta({ readOnly: true }).exactOptional(),
    start_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    sub_dag: DAGSchema.exactOptional(),
    task_id: z.string().meta({ readOnly: true }).exactOptional(),
    template_fields: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
    trigger_rule: TriggerRuleSchema.exactOptional(),
    ui_color: ColorSchema.exactOptional(),
    ui_fgcolor: ColorSchema.exactOptional(),
    wait_for_downstream: z.boolean().meta({ readOnly: true }).exactOptional(),
    weight_rule: WeightRuleSchema.exactOptional(),
  })
  .meta({
    description:
      'For details see:\n[airflow.models.BaseOperator](https://airflow.apache.org/docs/apache-airflow/stable/_api/airflow/models/index.html#airflow.models.BaseOperator)\n',
  })

export type Task = z.infer<typeof TaskSchema>

export const TaskCollectionSchema = z
  .object({ tasks: z.array(TaskSchema).exactOptional() })
  .meta({ description: 'Collection of tasks.' })

export type TaskCollection = z.infer<typeof TaskCollectionSchema>

export const TriggerSchema = z.object({
  classpath: z.string().exactOptional(),
  created_date: z.string().exactOptional(),
  id: z.int().exactOptional(),
  kwargs: z.string().exactOptional(),
  triggerer_id: z.int().nullable().exactOptional(),
})

export type Trigger = z.infer<typeof TriggerSchema>

export const TaskInstanceSchema = z.object({
  dag_id: z.string().exactOptional(),
  dag_run_id: z
    .string()
    .meta({ description: 'The DagRun ID for this task instance\n\n*New in version 2.3.0*\n' })
    .exactOptional(),
  duration: z.number().nullable().exactOptional(),
  end_date: z.string().nullable().exactOptional(),
  execution_date: z.string().exactOptional(),
  executor_config: z.string().exactOptional(),
  hostname: z.string().exactOptional(),
  map_index: z.int().exactOptional(),
  max_tries: z.int().exactOptional(),
  note: z
    .string()
    .nullable()
    .meta({
      description:
        'Contains manually entered notes by the user about the TaskInstance.\n\n*New in version 2.5.0*\n',
    })
    .exactOptional(),
  operator: z
    .string()
    .nullable()
    .meta({ description: '*Changed in version 2.1.1*&#58; Field becomes nullable.\n' })
    .exactOptional(),
  pid: z.int().nullable().exactOptional(),
  pool: z.string().exactOptional(),
  pool_slots: z.int().exactOptional(),
  priority_weight: z.int().nullable().exactOptional(),
  queue: z.string().nullable().exactOptional(),
  queued_when: z.string().nullable().exactOptional(),
  rendered_fields: z
    .object({})
    .meta({ description: 'JSON object describing rendered fields.\n\n*New in version 2.3.0*\n' })
    .exactOptional(),
  sla_miss: SLAMissSchema.nullable().exactOptional(),
  start_date: z.string().nullable().exactOptional(),
  state: TaskStateSchema.nullable().exactOptional(),
  task_id: z.string().exactOptional(),
  trigger: TriggerSchema.nullable().exactOptional(),
  triggerer_job: JobSchema.nullable().exactOptional(),
  try_number: z.int().exactOptional(),
  unixname: z.string().exactOptional(),
})

export type TaskInstance = z.infer<typeof TaskInstanceSchema>

export const TaskInstanceCollectionSchema = z
  .intersection(
    z.object({ task_instances: z.array(TaskInstanceSchema).exactOptional() }),
    CollectionInfoSchema,
  )
  .meta({
    description:
      "Collection of task instances.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  })

export type TaskInstanceCollection = z.infer<typeof TaskInstanceCollectionSchema>

export const TaskInstanceReferenceSchema = z.object({
  dag_id: z.string().meta({ description: 'The DAG ID.', readOnly: true }).exactOptional(),
  dag_run_id: z.string().meta({ description: 'The DAG run ID.', readOnly: true }).exactOptional(),
  execution_date: z.string().meta({ readOnly: true }).exactOptional(),
  task_id: z.string().meta({ description: 'The task ID.', readOnly: true }).exactOptional(),
})

export type TaskInstanceReference = z.infer<typeof TaskInstanceReferenceSchema>

export const TaskInstanceReferenceCollectionSchema = z.object({
  task_instances: z.array(TaskInstanceReferenceSchema).exactOptional(),
})

export type TaskInstanceReferenceCollection = z.infer<typeof TaskInstanceReferenceCollectionSchema>

export const UpdateDagRunStateSchema = z
  .object({
    state: z
      .enum(['success', 'failed', 'queued'])
      .meta({ description: 'The state to set this DagRun' })
      .exactOptional(),
  })
  .meta({ description: 'Modify the state of a DAG run.\n\n*New in version 2.2.0*\n' })

export type UpdateDagRunState = z.infer<typeof UpdateDagRunStateSchema>

export const UpdateTaskInstanceSchema = z.object({
  dry_run: z
    .boolean()
    .default(false)
    .meta({
      description:
        "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
    })
    .exactOptional(),
  new_state: z
    .enum(['success', 'failed'])
    .meta({ description: 'Expected new state.' })
    .exactOptional(),
})

export type UpdateTaskInstance = z.infer<typeof UpdateTaskInstanceSchema>

export const UpdateTaskInstancesStateSchema = z.object({
  dag_run_id: z
    .string()
    .meta({
      description:
        "The task instance's DAG run ID. Either set this or execution_date but not both.\n\n*New in version 2.3.0*\n",
    })
    .exactOptional(),
  dry_run: z
    .boolean()
    .default(true)
    .meta({
      description:
        "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be affected, but won't be modified in any way.\n",
    })
    .exactOptional(),
  execution_date: z
    .string()
    .meta({ description: 'The execution date. Either set this or dag_run_id but not both.' })
    .exactOptional(),
  include_downstream: z
    .boolean()
    .meta({ description: 'If set to true, downstream tasks are also affected.' })
    .exactOptional(),
  include_future: z
    .boolean()
    .meta({ description: 'If set to True, also tasks from future DAG Runs are affected.' })
    .exactOptional(),
  include_past: z
    .boolean()
    .meta({ description: 'If set to True, also tasks from past DAG Runs are affected.' })
    .exactOptional(),
  include_upstream: z
    .boolean()
    .meta({ description: 'If set to true, upstream tasks are also affected.' })
    .exactOptional(),
  new_state: z
    .enum(['success', 'failed'])
    .meta({ description: 'Expected new state.' })
    .exactOptional(),
  task_id: z.string().meta({ description: 'The task ID.' }).exactOptional(),
})

export type UpdateTaskInstancesState = z.infer<typeof UpdateTaskInstancesStateSchema>

export const UserCollectionItemSchema = z
  .object({
    active: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the user is active', readOnly: true })
      .exactOptional(),
    changed_on: z
      .string()
      .nullable()
      .meta({ description: 'The date user was changed', readOnly: true })
      .exactOptional(),
    created_on: z
      .string()
      .nullable()
      .meta({ description: 'The date user was created', readOnly: true })
      .exactOptional(),
    email: z
      .string()
      .min(1)
      .meta({
        description:
          "The user's email.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
      })
      .exactOptional(),
    failed_login_count: z
      .int()
      .nullable()
      .meta({ description: 'The number of times the login failed', readOnly: true })
      .exactOptional(),
    first_name: z
      .string()
      .meta({
        description:
          "The user's first name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
      })
      .exactOptional(),
    last_login: z
      .string()
      .nullable()
      .meta({ description: 'The last user login', readOnly: true })
      .exactOptional(),
    last_name: z
      .string()
      .meta({
        description:
          "The user's last name.\n\n*Changed in version 2.4.0*&#58; The requirement for this to be non-empty was removed.\n",
      })
      .exactOptional(),
    login_count: z
      .int()
      .nullable()
      .meta({ description: 'The login count', readOnly: true })
      .exactOptional(),
    roles: z
      .array(z.object({ name: z.string().exactOptional() }).nullable())
      .meta({
        description:
          'User roles.\n\n*Changed in version 2.2.0*&#58; Field is no longer read-only.\n',
      })
      .exactOptional(),
    username: z
      .string()
      .min(1)
      .meta({
        description:
          "The username.\n\n*Changed in version 2.2.0*&#58; A minimum character length requirement ('minLength') is added.\n",
      })
      .exactOptional(),
  })
  .meta({ description: 'A user object.\n\n*New in version 2.1.0*\n' })

export type UserCollectionItem = z.infer<typeof UserCollectionItemSchema>

export const UserSchema = z
  .intersection(
    UserCollectionItemSchema,
    z.object({ password: z.string().meta({ writeOnly: true }).exactOptional() }),
  )
  .meta({ description: 'A user object with sensitive data.\n\n*New in version 2.1.0*\n' })

export type User = z.infer<typeof UserSchema>

export const UserCollectionSchema = z
  .intersection(
    z.object({ users: z.array(UserCollectionItemSchema).exactOptional() }),
    CollectionInfoSchema,
  )
  .meta({ description: 'Collection of users.\n\n*New in version 2.1.0*\n' })

export type UserCollection = z.infer<typeof UserCollectionSchema>

export const VariableCollectionItemSchema = z
  .object({
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the variable.\n\n*New in version 2.4.0*\n' })
      .exactOptional(),
    key: z.string().exactOptional(),
  })
  .meta({
    description:
      'XCom entry collection item.\nThe value field are only available when retrieving a single object due to the sensitivity of this data.',
  })

export type VariableCollectionItem = z.infer<typeof VariableCollectionItemSchema>

export const VariableSchema = z
  .intersection(VariableCollectionItemSchema, z.object({ value: z.string().exactOptional() }))
  .meta({ description: 'Full representation of Variable' })

export type Variable = z.infer<typeof VariableSchema>

export const VariableCollectionSchema = z
  .intersection(
    z.object({ variables: z.array(VariableCollectionItemSchema).exactOptional() }),
    CollectionInfoSchema,
  )
  .meta({
    description:
      "Collection of variables.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  })

export type VariableCollection = z.infer<typeof VariableCollectionSchema>

export const VersionInfoSchema = z
  .object({
    git_version: z
      .string()
      .nullable()
      .meta({ description: 'The git version (including git commit hash)' })
      .exactOptional(),
    version: z.string().meta({ description: 'The version of Airflow' }).exactOptional(),
  })
  .meta({ description: 'Version information.' })

export type VersionInfo = z.infer<typeof VersionInfoSchema>

export const XComCollectionItemSchema = z
  .object({
    dag_id: z.string().exactOptional(),
    execution_date: z.string().exactOptional(),
    key: z.string().exactOptional(),
    task_id: z.string().exactOptional(),
    timestamp: z.string().exactOptional(),
  })
  .meta({
    description:
      'XCom entry collection item.\n\nThe value field is only available when reading a single object due to the size of the value.\n',
  })

export type XComCollectionItem = z.infer<typeof XComCollectionItemSchema>

export const XComSchema = z
  .intersection(
    XComCollectionItemSchema,
    z.object({ value: z.string().meta({ description: 'The value' }).exactOptional() }),
  )
  .meta({ description: 'Full representations of XCom entry.' })

export type XCom = z.infer<typeof XComSchema>

export const XComCollectionSchema = z
  .intersection(
    z.object({ xcom_entries: z.array(XComCollectionItemSchema).exactOptional() }),
    CollectionInfoSchema,
  )
  .meta({
    description:
      "Collection of XCom entries.\n\n*Changed in version 2.1.0*&#58; 'total_entries' field is added.\n",
  })

export type XComCollection = z.infer<typeof XComCollectionSchema>

export const ConnectionIDParamsSchema = z.string()
export const ContinuationTokenParamsSchema = z.string()
export const DAGIDParamsSchema = z.string()
export const DAGRunIDParamsSchema = z.string()
export const DatasetURIParamsSchema = z.string()
export const EventLogIDParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const FileTokenParamsSchema = z.string()
export const FilterDatasetIDParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const FilterDurationGTEParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const FilterDurationLTEParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const FilterEndDateGTEParamsSchema = z.iso.datetime({ offset: true })
export const FilterEndDateLTEParamsSchema = z.iso.datetime({ offset: true })
export const FilterExecutionDateGTEParamsSchema = z.iso.datetime({ offset: true })
export const FilterExecutionDateLTEParamsSchema = z.iso.datetime({ offset: true })
export const FilterMapIndexParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const FilterPoolParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const FilterQueueParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const FilterSourceDAGIDParamsSchema = z.string()
export const FilterSourceMapIndexParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const FilterSourceRunIDParamsSchema = z.string()
export const FilterSourceTaskIDParamsSchema = z.string()
export const FilterStartDateGTEParamsSchema = z.iso.datetime({ offset: true })
export const FilterStartDateLTEParamsSchema = z.iso.datetime({ offset: true })
export const FilterStateParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const FilterTagsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const FullContentParamsSchema = z.stringbool()
export const ImportErrorIDParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const MapIndexParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const OnlyActiveParamsSchema = z.stringbool().default(true)
export const OrderByParamsSchema = z.string()
export const PageLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(100)
export const PageOffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const PoolNameParamsSchema = z.string()
export const RoleNameParamsSchema = z.string()
export const TaskIDParamsSchema = z.string()
export const TaskTryNumberParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const UpdateMaskParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const UsernameParamsSchema = z.string()
export const VariableKeyParamsSchema = z.string()
export const XComKeyParamsSchema = z.string()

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
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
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
  param: z.object({ connection_id: z.string() }),
  response: ConnectionSchema,
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connection_id: z.string() }),
})

export const patchConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connection_id: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: ConnectionSchema,
  response: ConnectionSchema,
})

export const getDagSourcesFileTokenHandler = defineHandler({
  param: z.object({ file_token: z.string() }),
  response: z.object({ content: z.string().exactOptional() }),
})

export const getDagWarningsHandler = defineHandler({
  query: z.object({
    dag_id: z.string().exactOptional(),
    warning_type: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
  }),
  response: DagWarningCollectionSchema,
})

export const getDagsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    only_active: z.stringbool().default(true).exactOptional(),
    dag_id_pattern: z.string().exactOptional(),
  }),
  response: DAGCollectionSchema,
})

export const patchDagsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    update_mask: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    only_active: z.stringbool().default(true).exactOptional(),
    dag_id_pattern: z.string(),
  }),
  json: DAGSchema,
  response: DAGCollectionSchema,
})

export const getDagsDagIdHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  response: DAGSchema,
})

export const deleteDagsDagIdHandler = defineHandler({ param: z.object({ dag_id: z.string() }) })

export const patchDagsDagIdHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: DAGSchema,
  response: DAGSchema,
})

export const postDagsDagIdClearTaskInstancesHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  json: ClearTaskInstancesSchema,
  response: TaskInstanceReferenceCollectionSchema,
})

export const getDagsDagIdDagRunsHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    execution_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
    execution_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
    start_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
    start_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
    end_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
    end_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
  }),
  response: DAGRunCollectionSchema,
})

export const postDagsDagIdDagRunsHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  json: DAGRunSchema,
  response: DAGRunSchema,
})

export const getDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  response: DAGRunSchema,
})

export const deleteDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
})

export const patchDagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  json: UpdateDagRunStateSchema,
  response: DAGRunSchema,
})

export const postDagsDagIdDagRunsDagRunIdClearHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  json: ClearDagRunSchema,
  response: DAGRunSchema,
})

export const patchDagsDagIdDagRunsDagRunIdSetNoteHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  json: SetDagRunNoteSchema,
  response: DAGRunSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  query: z.object({
    execution_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
    execution_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
    start_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
    start_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
    end_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
    end_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
    duration_gte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    duration_lte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pool: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    queue: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: TaskInstanceCollectionSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  response: TaskInstanceSchema,
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  json: UpdateTaskInstanceSchema,
  response: TaskInstanceReferenceSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  response: ExtraLinkCollectionSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    execution_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
    execution_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
    start_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
    start_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
    end_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
    end_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
    duration_gte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    duration_lte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pool: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    queue: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
  }),
  response: TaskInstanceCollectionSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumberHandler = defineHandler(
  {
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      task_try_number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({
      full_content: z.stringbool().exactOptional(),
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      token: z.string().exactOptional(),
    }),
    response: z.object({
      content: z.string().exactOptional(),
      continuation_token: z.string().exactOptional(),
    }),
  },
)

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNoteHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  json: SetTaskInstanceNoteSchema,
  response: TaskInstanceSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: XComCollectionSchema,
})

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      xcom_key: z.string(),
    }),
    query: z.object({ deserialize: z.stringbool().default(false).exactOptional() }),
    response: XComSchema,
  })

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: z.object({
    dag_id: z.string(),
    dag_run_id: z.string(),
    task_id: z.string(),
    map_index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TaskInstanceSchema,
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: z.object({
    dag_id: z.string(),
    dag_run_id: z.string(),
    task_id: z.string(),
    map_index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UpdateTaskInstanceSchema,
  response: TaskInstanceReferenceSchema,
})

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNoteHandler = defineHandler(
  {
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      map_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    json: SetTaskInstanceNoteSchema,
    response: TaskInstanceSchema,
  },
)

export const getDagsDagIdDagRunsDagRunIdUpstreamDatasetEventsHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  response: DatasetEventCollectionSchema,
})

export const getDagsDagIdDetailsHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  response: DAGDetailSchema,
})

export const getDagsDagIdTasksHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  query: z.object({ order_by: z.string().exactOptional() }),
  response: TaskCollectionSchema,
})

export const getDagsDagIdTasksTaskIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), task_id: z.string() }),
  response: TaskSchema,
})

export const postDagsDagIdUpdateTaskInstancesStateHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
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
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
    uri_pattern: z.string().exactOptional(),
  }),
  response: DatasetCollectionSchema,
})

export const getDatasetsEventsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
    dataset_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    source_dag_id: z.string().exactOptional(),
    source_task_id: z.string().exactOptional(),
    source_run_id: z.string().exactOptional(),
    source_map_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: DatasetEventCollectionSchema,
})

export const getDatasetsUriHandler = defineHandler({
  param: z.object({ uri: z.string() }),
  response: DatasetSchema,
})

export const getEventLogsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
  }),
  response: EventLogCollectionSchema,
})

export const getEventLogsEventLogIdHandler = defineHandler({
  param: z.object({
    event_log_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EventLogSchema,
})

export const getHealthHandler = defineHandler({ response: HealthInfoSchema })

export const getImportErrorsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
  }),
  response: ImportErrorCollectionSchema,
})

export const getImportErrorsImportErrorIdHandler = defineHandler({
  param: z.object({
    import_error_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ImportErrorSchema,
})

export const getPermissionsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: ActionCollectionSchema,
})

export const getPluginsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: PluginCollectionSchema,
})

export const getPoolsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
  }),
  response: PoolCollectionSchema,
})

export const postPoolsHandler = defineHandler({ json: PoolSchema, response: PoolSchema })

export const getPoolsPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  response: PoolSchema,
})

export const deletePoolsPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
})

export const patchPoolsPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: PoolSchema,
  response: PoolSchema,
})

export const getProvidersHandler = defineHandler({
  response: z.intersection(ProviderCollectionSchema, CollectionInfoSchema),
})

export const getRolesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
  }),
  response: RoleCollectionSchema,
})

export const postRolesHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

export const getRolesRoleNameHandler = defineHandler({
  param: z.object({ role_name: z.string() }),
  response: RoleSchema,
})

export const deleteRolesRoleNameHandler = defineHandler({
  param: z.object({ role_name: z.string() }),
})

export const patchRolesRoleNameHandler = defineHandler({
  param: z.object({ role_name: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: RoleSchema,
  response: RoleSchema,
})

export const getUsersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
  }),
  response: UserCollectionSchema,
})

export const postUsersHandler = defineHandler({ json: UserSchema, response: UserSchema })

export const getUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: UserCollectionItemSchema,
})

export const deleteUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
})

export const patchUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: UserSchema,
  response: RoleSchema,
})

export const getVariablesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
  }),
  response: VariableCollectionSchema,
})

export const postVariablesHandler = defineHandler({
  json: VariableSchema,
  response: VariableSchema,
})

export const getVariablesVariableKeyHandler = defineHandler({
  param: z.object({ variable_key: z.string() }),
  response: VariableSchema,
})

export const deleteVariablesVariableKeyHandler = defineHandler({
  param: z.object({ variable_key: z.string() }),
})

export const patchVariablesVariableKeyHandler = defineHandler({
  param: z.object({ variable_key: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: VariableSchema,
  response: VariableSchema,
})

export const getVersionHandler = defineHandler({ response: VersionInfoSchema })
