import { t, type UnwrapSchema } from 'elysia'

export const TasksModel = {
  ListTasksQuery: t.Object({
    name_prefix: t.Optional(t.String()),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'UNKNOWN',
          'QUEUED',
          'INITIALIZING',
          'RUNNING',
          'PAUSED',
          'COMPLETE',
          'EXECUTOR_ERROR',
          'SYSTEM_ERROR',
          'CANCELED',
          'PREEMPTED',
          'CANCELING',
        ],
        {
          example: 'COMPLETE',
          description:
            "Task state as defined by the server.\n\n - `UNKNOWN`: The state of the task is unknown. The cause for this status\n  message may be dependent on the underlying system. The `UNKNOWN` states\n  provides a safe default for messages where this field is missing so\n  that a missing field does not accidentally imply that\n  the state is QUEUED.\n - `QUEUED`: The task is queued and awaiting resources to begin computing.\n - `INITIALIZING`: The task has been assigned to a worker and is currently preparing to run.\nFor example, the worker may be turning on, downloading input files, etc.\n - `RUNNING`: The task is running. Input files are downloaded and the first Executor\nhas been started.\n - `PAUSED`: The task is paused. The reasons for this would be tied to\n  the specific system running the job. An implementation may have the ability\n  to pause a task, but this is not required.\n - `COMPLETE`: The task has completed running. Executors have exited without error\nand output files have been successfully uploaded.\n - `EXECUTOR_ERROR`: The task encountered an error in one of the Executor processes. Generally,\nthis means that an Executor exited with a non-zero exit code.\n - `SYSTEM_ERROR`: The task was stopped due to a system error, but not from an Executor,\nfor example an upload failed due to network issues, the worker's ran out\nof disk space, etc.\n - `CANCELED`: The task was canceled by the user, and downstream resources have been deleted.\n - `CANCELING`: The task was canceled by the user,\nbut the downstream resources are still awaiting deletion.\n - `PREEMPTED`: The task is stopped (preempted) by the system. The reasons for this would be tied to\nthe specific system running the job. Generally, this means that the system reclaimed the compute\ncapacity for reallocation.",
          default: 'UNKNOWN',
          readOnly: true,
        },
      ),
    ),
    tag_key: t.Optional(t.Array(t.String())),
    tag_value: t.Optional(t.Array(t.String())),
    page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    page_token: t.Optional(t.String()),
    view: t.Optional(t.UnionEnum(['MINIMAL', 'BASIC', 'FULL'], { default: 'MINIMAL' })),
  }),
  GetTaskParams: t.Object({ id: t.String() }),
  GetTaskQuery: t.Object({
    view: t.Optional(t.UnionEnum(['MINIMAL', 'BASIC', 'FULL'], { default: 'MINIMAL' })),
  }),
} as const

export type TasksModel = { [k in keyof typeof TasksModel]: UnwrapSchema<(typeof TasksModel)[k]> }
