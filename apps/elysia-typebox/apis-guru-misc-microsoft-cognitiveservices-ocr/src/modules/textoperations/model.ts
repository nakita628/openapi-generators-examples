import { t, type UnwrapSchema } from 'elysia'

export const TextoperationsModel = {
  GetTextOperationResultParams: t.Object({ operationId: t.String() }),
} as const

export type TextoperationsModel = {
  [k in keyof typeof TextoperationsModel]: UnwrapSchema<(typeof TextoperationsModel)[k]>
}
