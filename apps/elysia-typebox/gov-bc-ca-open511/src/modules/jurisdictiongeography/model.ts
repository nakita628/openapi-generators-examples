import { t, type UnwrapSchema } from 'elysia'

export const JurisdictiongeographyModel = {
  getJurisdictiongeographyQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
} as const

export type JurisdictiongeographyModel = {
  [k in keyof typeof JurisdictiongeographyModel]: UnwrapSchema<
    (typeof JurisdictiongeographyModel)[k]
  >
}
