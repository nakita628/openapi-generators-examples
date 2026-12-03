import { t, type UnwrapSchema } from 'elysia'

export const WhatsappModel = { GetWAAccountParams: t.Object({ external_id: t.String() }) } as const

export type WhatsappModel = {
  [k in keyof typeof WhatsappModel]: UnwrapSchema<(typeof WhatsappModel)[k]>
}
