import { t, type UnwrapSchema } from 'elysia'
import {
  CommonErrorCauseSchema,
  TasksCommonTaskInfoSchema,
  TasksCommonTaskResponseSchema,
} from '../../components/schemas'

export const TasksModel = {
  tasksList0Query: t.Object({
    actions: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    detailed: t.Optional(t.Boolean({ default: false })),
    group_by: t.Optional(t.UnionEnum(['nodes', 'none', 'parents'], { default: 'nodes' })),
    nodes: t.Optional(
      t.Array(t.String(), {
        description:
          "A comma-separated list of node IDs or names used to limit the returned information. Use `_local` to return information from the node you're connecting to, specify the node name to get information from a specific node, or keep the parameter empty to get information from all nodes.",
      }),
    ),
    parent_task_id: t.Optional(t.String({ description: 'The unique identifier for a resource.' })),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  tasksCancel0Query: t.Object({
    actions: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    nodes: t.Optional(t.Array(t.String())),
    parent_task_id: t.Optional(t.String()),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  tasksGet0Params: t.Object({
    task_id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  tasksGet0Query: t.Object({
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
        default: '30s',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  tasksGet0Response200: t.Object({
    completed: t.Boolean(),
    task: TasksCommonTaskInfoSchema,
    response: t.Optional(TasksCommonTaskResponseSchema),
    error: t.Optional(CommonErrorCauseSchema),
  }),
  tasksCancel1Params: t.Object({
    task_id: t.String({ description: 'The unique identifier of a task.' }),
  }),
  tasksCancel1Query: t.Object({
    actions: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    nodes: t.Optional(t.Array(t.String())),
    parent_task_id: t.Optional(t.String()),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
} as const

export type TasksModel = { [k in keyof typeof TasksModel]: UnwrapSchema<(typeof TasksModel)[k]> }
