import { t, type UnwrapSchema } from 'elysia'

export const JurisdictionModel = {
  getJurisdictionQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
} as const

export type JurisdictionModel = {
  [k in keyof typeof JurisdictionModel]: UnwrapSchema<(typeof JurisdictionModel)[k]>
}
