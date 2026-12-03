import { t, type UnwrapSchema } from 'elysia'
import { SynonymItemSchemaSchema, SynonymSetSchemaSchema } from '../../components/schemas'

export const SynonymSetsModel = {
  retrieveSynonymSetsResponse200: t.Array(SynonymSetSchemaSchema),
  retrieveSynonymSetParams: t.Object({ synonymSetName: t.String() }),
  upsertSynonymSetParams: t.Object({ synonymSetName: t.String() }),
  deleteSynonymSetParams: t.Object({ synonymSetName: t.String() }),
  retrieveSynonymSetItemsParams: t.Object({ synonymSetName: t.String() }),
  retrieveSynonymSetItemsResponse200: t.Array(SynonymItemSchemaSchema),
  retrieveSynonymSetItemParams: t.Object({ synonymSetName: t.String(), itemId: t.String() }),
  upsertSynonymSetItemParams: t.Object({ synonymSetName: t.String(), itemId: t.String() }),
  deleteSynonymSetItemParams: t.Object({ synonymSetName: t.String(), itemId: t.String() }),
} as const

export type SynonymSetsModel = {
  [k in keyof typeof SynonymSetsModel]: UnwrapSchema<(typeof SynonymSetsModel)[k]>
}
