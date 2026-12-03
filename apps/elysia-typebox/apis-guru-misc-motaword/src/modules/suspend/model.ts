import { t, type UnwrapSchema } from 'elysia'

export const SuspendModel = {
  suspendUserParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type SuspendModel = {
  [k in keyof typeof SuspendModel]: UnwrapSchema<(typeof SuspendModel)[k]>
}
