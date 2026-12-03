import { t, type UnwrapSchema } from 'elysia'
import { AssociationResultsSchema } from '../../components/schemas'

export const RelationModel = {
  get_relation_usage_resourceQuery: t.Object({
    subject_taxon: t.Optional(t.String()),
    evidence: t.Optional(t.String()),
  }),
  get_relation_usage_resourceResponse200: t.Array(AssociationResultsSchema),
  get_relation_usage_between_resourceParams: t.Object({
    subject_category: t.String(),
    object_category: t.String(),
  }),
  get_relation_usage_between_resourceQuery: t.Object({
    subject_taxon: t.Optional(t.String()),
    evidence: t.Optional(t.String()),
  }),
  get_relation_usage_between_resourceResponse200: t.Array(AssociationResultsSchema),
  get_relation_usage_pivot_resourceQuery: t.Object({
    subject_taxon: t.Optional(t.String()),
    evidence: t.Optional(t.String()),
  }),
  get_relation_usage_pivot_resourceResponse200: t.Array(AssociationResultsSchema),
  get_relation_usage_pivot_label_resourceQuery: t.Object({
    subject_taxon: t.Optional(t.String()),
    evidence: t.Optional(t.String()),
  }),
  get_relation_usage_pivot_label_resourceResponse200: t.Array(AssociationResultsSchema),
} as const

export type RelationModel = {
  [k in keyof typeof RelationModel]: UnwrapSchema<(typeof RelationModel)[k]>
}
