import { t, type UnwrapSchema } from 'elysia'

export const OperationsModel = {
  getOperationParams: t.Object({
    'operation-id': t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type OperationsModel = {
  [k in keyof typeof OperationsModel]: UnwrapSchema<(typeof OperationsModel)[k]>
}
