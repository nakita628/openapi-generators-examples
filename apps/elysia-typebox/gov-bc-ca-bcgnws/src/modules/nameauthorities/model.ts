import { t, type UnwrapSchema } from 'elysia'

export const NameauthoritiesModel = {
  getNameAuthoritiesQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml'], { default: 'json' }),
  }),
} as const

export type NameauthoritiesModel = {
  [k in keyof typeof NameauthoritiesModel]: UnwrapSchema<(typeof NameauthoritiesModel)[k]>
}
