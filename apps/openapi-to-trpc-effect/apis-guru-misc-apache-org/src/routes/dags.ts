import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DAGCollectionSchema,
  DAGDetailSchema,
  DAGRunCollectionSchema,
  DAGRunSchema,
  DAGSchema,
  DagStateSchema,
  DatasetEventCollectionSchema,
  ExtraLinkCollectionSchema,
  ListDagRunsFormSchema,
  ListTaskInstanceFormSchema,
  ScheduleIntervalSchema,
  TagSchema,
  TaskCollectionSchema,
  TaskInstanceCollectionSchema,
  TaskInstanceReferenceCollectionSchema,
  TaskInstanceReferenceSchema,
  TaskInstanceSchema,
  TaskSchema,
  XComCollectionSchema,
  XComSchema,
} from '../components'

const t = initTRPC.create()

export const dagsRouter = t.router({
  getDags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          order_by: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          only_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          dag_id_pattern: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          update_mask: Schema.optionalKey(Schema.Array(Schema.String)),
          only_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          dag_id_pattern: Schema.String,
          dag_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the DAG.', readOnly: true }),
          ),
          default_view: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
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
            Schema.String.annotate({
              description: 'The absolute path to the file.',
              readOnly: true,
            }),
          ),
          has_import_errors: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the DAG has import errors\n\n*New in version 2.3.0*\n',
              readOnly: true,
            }),
          ),
          has_task_concurrency_limits: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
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
              description:
                'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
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
              description:
                'The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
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
              description:
                'The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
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
              description:
                'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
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
          timetable_description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DAGSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDagsDagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          update_mask: Schema.optionalKey(Schema.Array(Schema.String)),
          default_view: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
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
            Schema.String.annotate({
              description: 'The absolute path to the file.',
              readOnly: true,
            }),
          ),
          has_import_errors: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the DAG has import errors\n\n*New in version 2.3.0*\n',
              readOnly: true,
            }),
          ),
          has_task_concurrency_limits: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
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
              description:
                'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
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
              description:
                'The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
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
              description:
                'The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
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
              description:
                'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdClearTaskInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The DagRun ID for this task instance',
            }),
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
          include_future: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to True, also tasks from future DAG Runs are affected.',
          }),
          include_parentdag: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Clear tasks in the parent dag of the subdag.',
            }),
          ),
          include_past: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If set to True, also tasks from past DAG Runs are affected.',
          }),
          include_subdags: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Clear tasks in subdags and clear external tasks indicated by ExternalTaskMarker.',
            }),
          ),
          include_upstream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If set to true, upstream tasks are also affected.' }),
          only_failed: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Only clear failed tasks.' }),
          only_running: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Only clear running tasks.' }),
          reset_dag_runs: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Set state of DAG runs to RUNNING.' }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({ description: 'The minimum execution date to clear.' }),
          ),
          task_ids: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(1))
              .annotate({
                description: 'A list of task ids to clear.\n\n*New in version 2.1.0*\n',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceReferenceCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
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
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdDagRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          conf: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'JSON object describing additional configuration parameters.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n',
            }),
          ),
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
          external_trigger: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ readOnly: true }),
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDagsDagIdDagRunsDagRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          state: Schema.optionalKey(
            Schema.Literals(['success', 'failed', 'queued']).annotate({
              description: 'The state to set this DagRun',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdDagRunsDagRunIdClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdSetNote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          note: Schema.optionalKey(
            Schema.String.annotate({ description: 'Custom notes left by users for this Dag Run.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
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
          duration_gte: Schema.optionalKey(Schema.Number),
          duration_lte: Schema.optionalKey(Schema.Number),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          pool: Schema.optionalKey(Schema.Array(Schema.String)),
          queue: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
          }),
          new_state: Schema.optionalKey(
            Schema.Literals(['success', 'failed']).annotate({ description: 'Expected new state.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtraLinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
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
          duration_gte: Schema.optionalKey(Schema.Number),
          duration_lte: Schema.optionalKey(Schema.Number),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          pool: Schema.optionalKey(Schema.Array(Schema.String)),
          queue: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          task_try_number: Schema.Number.check(Schema.isInt()),
          full_content: Schema.optionalKey(Schema.Boolean),
          map_index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(Schema.String),
          continuation_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          note: Schema.String.annotate({
            description: 'The custom note to set for this Task Instance.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(XComCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          xcom_key: Schema.String,
          deserialize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(XComSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Number.check(Schema.isInt()),
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
          }),
          new_state: Schema.optionalKey(
            Schema.Literals(['success', 'failed']).annotate({ description: 'Expected new state.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Number.check(Schema.isInt()),
          note: Schema.String.annotate({
            description: 'The custom note to set for this Task Instance.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdUpstreamDatasetEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetEventCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DAGDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dag_id: Schema.String, order_by: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String, task_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdUpdateTaskInstancesState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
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
            Schema.Boolean.annotate({
              description: 'If set to true, downstream tasks are also affected.',
            }),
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
            Schema.Boolean.annotate({
              description: 'If set to true, upstream tasks are also affected.',
            }),
          ),
          new_state: Schema.optionalKey(
            Schema.Literals(['success', 'failed']).annotate({ description: 'Expected new state.' }),
          ),
          task_id: Schema.optionalKey(Schema.String.annotate({ description: 'The task ID.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceReferenceCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagRunsList: t.procedure
    .input(Schema.toStandardSchemaV1(ListDagRunsFormSchema))
    .output(Schema.toStandardSchemaV1(DAGRunCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagRunsTaskInstancesList: t.procedure
    .input(Schema.toStandardSchemaV1(ListTaskInstanceFormSchema))
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
