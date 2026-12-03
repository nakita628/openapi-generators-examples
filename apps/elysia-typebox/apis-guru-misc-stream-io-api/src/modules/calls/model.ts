import { t, type UnwrapSchema } from 'elysia'

export const CallsModel = {
  GetCallToken_call_id_0Params: t.Object({ call_id: t.String({ writeOnly: true }) }),
} as const

export type CallsModel = { [k in keyof typeof CallsModel]: UnwrapSchema<(typeof CallsModel)[k]> }
