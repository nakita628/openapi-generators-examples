import { t, type UnwrapSchema } from 'elysia'

export const OperationModel = {
  getOperationParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type OperationModel = {
  [k in keyof typeof OperationModel]: UnwrapSchema<(typeof OperationModel)[k]>
}
