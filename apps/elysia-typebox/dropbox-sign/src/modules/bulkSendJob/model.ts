import { t, type UnwrapSchema } from 'elysia'

export const BulkSendJobModel = {
  bulkSendJobGetParams: t.Object({ bulk_send_job_id: t.String() }),
  bulkSendJobGetQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
  }),
  bulkSendJobListQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
  }),
} as const

export type BulkSendJobModel = {
  [k in keyof typeof BulkSendJobModel]: UnwrapSchema<(typeof BulkSendJobModel)[k]>
}
