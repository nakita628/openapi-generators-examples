import { t, type UnwrapSchema } from 'elysia'

export const ViberServiceMsgModel = {
  GetVSMAccountParams: t.Object({ external_id: t.String() }),
} as const

export type ViberServiceMsgModel = {
  [k in keyof typeof ViberServiceMsgModel]: UnwrapSchema<(typeof ViberServiceMsgModel)[k]>
}
