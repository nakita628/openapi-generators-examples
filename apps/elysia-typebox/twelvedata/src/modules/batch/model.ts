import { t, type UnwrapSchema } from 'elysia'
import { AdvancedRequestValueSchema } from '../../components/schemas'

export const BatchModel = {
  advancedBody: t.Record(t.String(), AdvancedRequestValueSchema),
} as const

export type BatchModel = { [k in keyof typeof BatchModel]: UnwrapSchema<(typeof BatchModel)[k]> }
