import { t, type UnwrapSchema } from 'elysia'

export const WaitfortaskModel = {
  waitForTaskQuery: t.Object({
    indexName: t.String(),
    taskID: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type WaitfortaskModel = {
  [k in keyof typeof WaitfortaskModel]: UnwrapSchema<(typeof WaitfortaskModel)[k]>
}
