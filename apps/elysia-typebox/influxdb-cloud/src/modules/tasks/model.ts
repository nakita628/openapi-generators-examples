import { t, type UnwrapSchema } from 'elysia'

export const TasksModel = {
  GetTasksIDRunsParams: t.Object({ taskID: t.String() }),
  GetTasksIDRunsQuery: t.Object({
    after: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    afterTime: t.Optional(t.Date()),
    beforeTime: t.Optional(t.Date()),
  }),
  GetTasksIDRunsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTasksIDRunsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PostTasksIDRunsParams: t.Object({ taskID: t.String() }),
  PostTasksIDRunsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostTasksIDRunsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  GetTasksIDRunsIDParams: t.Object({ taskID: t.String(), runID: t.String() }),
  GetTasksIDRunsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTasksIDRunsIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  DeleteTasksIDRunsIDParams: t.Object({ taskID: t.String(), runID: t.String() }),
  DeleteTasksIDRunsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteTasksIDRunsIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PostTasksIDRunsIDRetryParams: t.Object({ taskID: t.String(), runID: t.String() }),
  PostTasksIDRunsIDRetryHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostTasksIDRunsIDRetryResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  GetTasksIDLogsParams: t.Object({ taskID: t.String() }),
  GetTasksIDLogsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTasksIDLogsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  GetTasksIDRunsIDLogsParams: t.Object({ taskID: t.String(), runID: t.String() }),
  GetTasksIDRunsIDLogsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTasksIDRunsIDLogsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  GetTasksIDLabelsParams: t.Object({ taskID: t.String() }),
  GetTasksIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTasksIDLabelsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PostTasksIDLabelsParams: t.Object({ taskID: t.String() }),
  PostTasksIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostTasksIDLabelsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  DeleteTasksIDLabelsIDParams: t.Object({ taskID: t.String(), labelID: t.String() }),
  DeleteTasksIDLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteTasksIDLabelsIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  GetTasksIDMembersParams: t.Object({ taskID: t.String() }),
  GetTasksIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostTasksIDMembersParams: t.Object({ taskID: t.String() }),
  PostTasksIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteTasksIDMembersIDParams: t.Object({ userID: t.String(), taskID: t.String() }),
  DeleteTasksIDMembersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTasksIDOwnersParams: t.Object({ taskID: t.String() }),
  GetTasksIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTasksIDOwnersResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PostTasksIDOwnersParams: t.Object({ taskID: t.String() }),
  PostTasksIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostTasksIDOwnersResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  DeleteTasksIDOwnersIDParams: t.Object({ userID: t.String(), taskID: t.String() }),
  DeleteTasksIDOwnersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTasksQuery: t.Object({
    name: t.Optional(t.String()),
    after: t.Optional(t.String()),
    user: t.Optional(t.String()),
    org: t.Optional(t.String()),
    orgID: t.Optional(t.String()),
    status: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 500, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    sortBy: t.Optional(t.Literal('name')),
    type: t.Optional(t.UnionEnum(['basic', 'system'], { default: '' })),
    scriptID: t.Optional(t.String()),
  }),
  GetTasksHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTasksResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PostTasksHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostTasksResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  GetTasksIDParams: t.Object({ taskID: t.String() }),
  GetTasksIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTasksIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  DeleteTasksIDParams: t.Object({ taskID: t.String() }),
  DeleteTasksIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteTasksIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PatchTasksIDParams: t.Object({ taskID: t.String() }),
  PatchTasksIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchTasksIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
} as const

export type TasksModel = { [k in keyof typeof TasksModel]: UnwrapSchema<(typeof TasksModel)[k]> }
