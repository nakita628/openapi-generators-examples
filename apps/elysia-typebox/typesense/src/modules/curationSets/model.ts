import { t, type UnwrapSchema } from 'elysia'
import { CurationItemSchemaSchema, CurationSetSchemaSchema } from '../../components/schemas'

export const CurationSetsModel = {
  retrieveCurationSetsResponse200: t.Array(CurationSetSchemaSchema),
  retrieveCurationSetParams: t.Object({ curationSetName: t.String() }),
  upsertCurationSetParams: t.Object({ curationSetName: t.String() }),
  deleteCurationSetParams: t.Object({ curationSetName: t.String() }),
  retrieveCurationSetItemsParams: t.Object({ curationSetName: t.String() }),
  retrieveCurationSetItemsResponse200: t.Array(CurationItemSchemaSchema),
  retrieveCurationSetItemParams: t.Object({ curationSetName: t.String(), itemId: t.String() }),
  upsertCurationSetItemParams: t.Object({ curationSetName: t.String(), itemId: t.String() }),
  deleteCurationSetItemParams: t.Object({ curationSetName: t.String(), itemId: t.String() }),
} as const

export type CurationSetsModel = {
  [k in keyof typeof CurationSetsModel]: UnwrapSchema<(typeof CurationSetsModel)[k]>
}
