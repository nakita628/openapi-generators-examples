import { t, type UnwrapSchema } from 'elysia'

export const BelegeModel = {
  getBelegeByBelegUuidParams: t.Object({ belegUuid: t.String() }),
} as const

export type BelegeModel = { [k in keyof typeof BelegeModel]: UnwrapSchema<(typeof BelegeModel)[k]> }
