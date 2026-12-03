import { t, type UnwrapSchema } from 'elysia'

export const TasksModel = {
  ListtasksbyassigneeQuery: t.Object({
    'assignee.email': t.Optional(t.String({ example: '{{assigneeEmail}}' })),
    'target.id': t.Optional(t.String({ example: '{{targetId}}' })),
    context: t.Optional(t.String({ example: '{{context}}' })),
    page: t.Optional(t.String({ example: '{{page}}' })),
    perPage: t.Optional(t.String({ example: '{{desired number per page}}' })),
    status: t.Optional(t.String({ example: 'open' })),
  }),
  ListtasksbyassigneeHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  ListtasksbyassigneeResponse200: t.Unknown(),
  NewTaskHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  NewTaskResponse200: t.Unknown(),
  GetTaskParams: t.Object({ taskId: t.String({ example: '123456abc' }) }),
  GetTaskHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  GetTaskResponse200: t.Unknown(),
  EditTaskParams: t.Object({ taskId: t.String({ example: '123456abc' }) }),
  EditTaskHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  EditTaskResponse200: t.Unknown(),
  AddCommentParams: t.Object({ taskId: t.String({ example: '123456abc' }) }),
  AddCommentHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  AddCommentResponse200: t.Unknown(),
} as const

export type TasksModel = { [k in keyof typeof TasksModel]: UnwrapSchema<(typeof TasksModel)[k]> }
