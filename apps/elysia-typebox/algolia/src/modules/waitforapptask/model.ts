import { t, type UnwrapSchema } from 'elysia'

export const WaitforapptaskModel = {
  waitForAppTaskQuery: t.Object({
    taskID: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type WaitforapptaskModel = {
  [k in keyof typeof WaitforapptaskModel]: UnwrapSchema<(typeof WaitforapptaskModel)[k]>
}
