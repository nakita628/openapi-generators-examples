import { t, type UnwrapSchema } from 'elysia'

export const InfoModel = {
  get_entry_info_info__entry__getParams: t.Object({ entry: t.String({ title: 'Entry' }) }),
} as const

export type InfoModel = { [k in keyof typeof InfoModel]: UnwrapSchema<(typeof InfoModel)[k]> }
