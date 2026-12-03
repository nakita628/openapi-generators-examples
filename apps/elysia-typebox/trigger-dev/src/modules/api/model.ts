import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = { streamBatchItemsParams: t.Object({ batchId: t.String() }) } as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
