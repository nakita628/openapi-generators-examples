import { t, type UnwrapSchema } from 'elysia'

export const CloseModel = {
  postCloseResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type CloseModel = { [k in keyof typeof CloseModel]: UnwrapSchema<(typeof CloseModel)[k]> }
