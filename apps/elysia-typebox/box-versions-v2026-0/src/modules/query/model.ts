import { t, type UnwrapSchema } from 'elysia'

export const QueryModel = {
  postQueryV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type QueryModel = { [k in keyof typeof QueryModel]: UnwrapSchema<(typeof QueryModel)[k]> }
