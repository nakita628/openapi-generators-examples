import { t, type UnwrapSchema } from 'elysia'
import { BatchRequestSchema, BatchResponseSchema } from '../../components/schemas'

export const BatchModel = {
  createBatchRequestQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(t.UnionEnum(['body', 'headers', 'status_code'], { default: undefined })),
    ),
  }),
  createBatchRequestBody: t.Object({ data: t.Optional(BatchRequestSchema) }),
  createBatchRequestResponse200: t.Object({ data: t.Optional(t.Array(BatchResponseSchema)) }),
} as const

export type BatchModel = { [k in keyof typeof BatchModel]: UnwrapSchema<(typeof BatchModel)[k]> }
