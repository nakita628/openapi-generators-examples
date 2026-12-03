import { t, type UnwrapSchema } from 'elysia'
import { EdgejobsTaskContainerSchema, PortainerEdgeJobSchema } from '../../components/schemas'

export const EdgeJobsModel = {
  EdgeJobListResponse200: t.Array(PortainerEdgeJobSchema),
  EdgeJobInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeJobUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeJobDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeJobFileParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeJobTasksListParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeJobTasksListResponse200: t.Array(EdgejobsTaskContainerSchema),
  EdgeJobTaskLogsInspectParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    taskID: t.Integer({ maximum: 9007199254740991 }),
  }),
  EdgeJobTasksCollectParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    taskID: t.Integer({ maximum: 9007199254740991 }),
  }),
  EdgeJobTasksClearParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    taskID: t.Integer({ maximum: 9007199254740991 }),
  }),
  EdgeJobCreateFileBody: t.Form({
    file: t.File({ description: 'Content of the Stack file' }),
    Name: t.String({ description: 'Name of the stack' }),
    CronExpression: t.String({ description: 'A cron expression to schedule this job' }),
    EdgeGroups: t.String({ description: 'JSON stringified array of Edge Groups ids' }),
    Endpoints: t.String({ description: 'JSON stringified array of Environment ids' }),
    Recurring: t.Optional(t.BooleanString({ description: 'If recurring' })),
  }),
} as const

export type EdgeJobsModel = {
  [k in keyof typeof EdgeJobsModel]: UnwrapSchema<(typeof EdgeJobsModel)[k]>
}
