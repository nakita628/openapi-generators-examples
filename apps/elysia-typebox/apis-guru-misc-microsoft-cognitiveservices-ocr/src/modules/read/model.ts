import { t, type UnwrapSchema } from 'elysia'

export const ReadModel = {
  GetReadOperationResultParams: t.Object({ operationId: t.String() }),
} as const

export type ReadModel = { [k in keyof typeof ReadModel]: UnwrapSchema<(typeof ReadModel)[k]> }
