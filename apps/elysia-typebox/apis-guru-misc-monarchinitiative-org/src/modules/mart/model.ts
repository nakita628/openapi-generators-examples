import { t, type UnwrapSchema } from 'elysia'

export const MartModel = {
  get_mart_case_associations_resourceParams: t.Object({
    taxon: t.String(),
    object_category: t.String(),
  }),
  get_mart_case_associations_resourceQuery: t.Object({ slim: t.Optional(t.Array(t.String())) }),
  get_mart_disease_associations_resourceParams: t.Object({
    taxon: t.String(),
    object_category: t.String(),
  }),
  get_mart_disease_associations_resourceQuery: t.Object({ slim: t.Optional(t.Array(t.String())) }),
  get_mart_gene_associations_resourceParams: t.Object({
    taxon: t.String(),
    object_category: t.String(),
  }),
  get_mart_gene_associations_resourceQuery: t.Object({ slim: t.Optional(t.Array(t.String())) }),
  get_mart_ortholog_associations_resourceParams: t.Object({
    taxon2: t.String(),
    taxon1: t.String(),
  }),
  get_mart_paralog_associations_resourceParams: t.Object({
    taxon2: t.String(),
    taxon1: t.String(),
  }),
} as const

export type MartModel = { [k in keyof typeof MartModel]: UnwrapSchema<(typeof MartModel)[k]> }
