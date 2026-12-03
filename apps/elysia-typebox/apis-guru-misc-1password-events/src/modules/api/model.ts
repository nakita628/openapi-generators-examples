import { t, type UnwrapSchema } from 'elysia'
import { CursorSchema, ResetCursorSchema } from '../../components/schemas'

export const ApiModel = {
  getItemUsagesBody: t.Union([CursorSchema, ResetCursorSchema]),
  getSignInAttemptsBody: t.Union([CursorSchema, ResetCursorSchema]),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
