import { t, type UnwrapSchema } from 'elysia'

export const Base64Model = {
  getBase64ByValueParams: t.Object({ value: t.String({ default: 'SFRUUEJJTiBpcyBhd2Vzb21l' }) }),
} as const

export type Base64Model = { [k in keyof typeof Base64Model]: UnwrapSchema<(typeof Base64Model)[k]> }
