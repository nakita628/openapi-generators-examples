import { t, type UnwrapSchema } from 'elysia'

export const AreasModel = {
  getAreasQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
} as const

export type AreasModel = { [k in keyof typeof AreasModel]: UnwrapSchema<(typeof AreasModel)[k]> }
