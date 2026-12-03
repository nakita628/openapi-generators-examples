import { t, type UnwrapSchema } from 'elysia'

export const SanctionsModel = {
  GetSourceSanctionedEntitiesParams: t.Object({
    source: t.UnionEnum(['ofac', 'uk', 'eu', 'au'], { default: undefined }),
  }),
} as const

export type SanctionsModel = {
  [k in keyof typeof SanctionsModel]: UnwrapSchema<(typeof SanctionsModel)[k]>
}
