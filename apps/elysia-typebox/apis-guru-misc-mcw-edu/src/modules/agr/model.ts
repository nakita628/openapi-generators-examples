import { t, type UnwrapSchema } from 'elysia'

export const AgrModel = {
  getAffectedGenomicModelsUsingGETParams: t.Object({ taxonId: t.String() }),
  getAllelesForTaxonUsingGETParams: t.Object({ taxonId: t.String() }),
  getExpressionForTaxonUsingGETParams: t.Object({ taxonId: t.String() }),
  getPhenotypesForTaxonUsingGETParams: t.Object({ taxonId: t.String() }),
  getVariantsForTaxonUsingGETParams: t.Object({ taxonId: t.String() }),
  getGenesForLatestAssemblyUsingGETParams: t.Object({ taxonId: t.String() }),
} as const

export type AgrModel = { [k in keyof typeof AgrModel]: UnwrapSchema<(typeof AgrModel)[k]> }
