import { t, type UnwrapSchema } from 'elysia'

export const CallbacksModel = {
  getCallbacksQuery: t.Object({
    date: t.Optional(t.Date()),
    status: t.Optional(t.UnionEnum(['IN_PROGRESS', 'COMPLETE', 'FAILURE'], { default: undefined })),
  }),
} as const

export type CallbacksModel = {
  [k in keyof typeof CallbacksModel]: UnwrapSchema<(typeof CallbacksModel)[k]>
}
