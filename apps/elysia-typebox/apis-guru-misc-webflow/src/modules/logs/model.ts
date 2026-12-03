import { t, type UnwrapSchema } from 'elysia'

export const LogsModel = {
  getLogsQuery: t.Object({
    workflowId: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    order: t.Optional(t.String()),
    transitionExecutionId: t.Optional(t.String()),
    transitionId: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
    workflowExecutionId: t.Optional(t.String()),
  }),
  getLogsByLogIdParams: t.Object({ logId: t.String() }),
  optionsLogsByLogIdParams: t.Object({ logId: t.String() }),
} as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
