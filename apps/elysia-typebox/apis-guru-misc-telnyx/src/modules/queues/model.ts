import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, QueueSchema, QueueCallSchema } from '../../components/schemas'

export const QueuesModel = {
  retrieveCallQueueParams: t.Object({ queue_name: t.String() }),
  retrieveCallQueueResponse200: t.Object(
    { data: t.Optional(QueueSchema) },
    { title: 'Queue Response' },
  ),
  listQueueCallsParams: t.Object({ queue_name: t.String() }),
  listQueueCallsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listQueueCallsResponse200: t.Object(
    { data: t.Optional(t.Array(QueueCallSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Queue Calls Response' },
  ),
  retrieveCallFromQueueParams: t.Object({ queue_name: t.String(), call_control_id: t.String() }),
  retrieveCallFromQueueResponse200: t.Object(
    { data: t.Optional(QueueCallSchema) },
    { title: 'Queue Call Response' },
  ),
} as const

export type QueuesModel = { [k in keyof typeof QueuesModel]: UnwrapSchema<(typeof QueuesModel)[k]> }
