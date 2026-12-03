import { t, type UnwrapSchema } from 'elysia'

export const RadioModel = {
  transmittersQuery: t.Object({ cursor: t.Optional(t.String()) }),
  transmitterParams: t.Object({ callSign: t.String() }),
  area_radioParams: t.Object({ callSign: t.String() }),
} as const

export type RadioModel = { [k in keyof typeof RadioModel]: UnwrapSchema<(typeof RadioModel)[k]> }
