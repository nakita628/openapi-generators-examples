import { t, type UnwrapSchema } from 'elysia'

export const TaxonomiesModel = {
  taxonomies_readParams: t.Object({ taxonomy_id: t.String() }),
} as const

export type TaxonomiesModel = {
  [k in keyof typeof TaxonomiesModel]: UnwrapSchema<(typeof TaxonomiesModel)[k]>
}
