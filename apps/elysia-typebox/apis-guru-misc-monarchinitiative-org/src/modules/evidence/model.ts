import { t, type UnwrapSchema } from 'elysia'
import { AssociationResultsSchema, GraphSchema } from '../../components/schemas'

export const EvidenceModel = {
  get_evidence_graph_objectParams: t.Object({ id: t.String() }),
  get_evidence_graph_objectResponse200: t.Array(GraphSchema),
  get_evidence_graph_tableParams: t.Object({ id: t.String() }),
  get_evidence_graph_tableQuery: t.Object({
    is_publication: t.Optional(t.Boolean({ default: false })),
  }),
  get_evidence_graph_tableResponse200: t.Array(AssociationResultsSchema),
} as const

export type EvidenceModel = {
  [k in keyof typeof EvidenceModel]: UnwrapSchema<(typeof EvidenceModel)[k]>
}
