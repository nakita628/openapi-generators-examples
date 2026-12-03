import { t, type UnwrapSchema } from 'elysia'
import { AssociationResultsSchema } from '../../components/schemas'

export const BioentitysetModel = {
  get_entity_set_associationsQuery: t.Object({
    subject: t.Optional(t.Array(t.String())),
    background: t.Optional(t.Array(t.String())),
    object_category: t.Optional(t.String()),
    object_slim: t.Optional(t.String()),
  }),
  get_entity_set_associationsResponse200: t.Array(AssociationResultsSchema),
  get_entity_set_summaryQuery: t.Object({
    subject: t.Optional(t.Array(t.String())),
    background: t.Optional(t.Array(t.String())),
    object_category: t.Optional(t.String()),
    object_slim: t.Optional(t.String()),
  }),
  get_entity_set_graph_resourceQuery: t.Object({
    subject: t.Optional(t.Array(t.String())),
    background: t.Optional(t.Array(t.String())),
    object_category: t.Optional(t.String()),
    object_slim: t.Optional(t.String()),
  }),
  get_entity_set_homologsQuery: t.Object({ subject: t.Optional(t.Array(t.String())) }),
  get_entity_set_homologsResponse200: t.Array(AssociationResultsSchema),
  get_over_representationQuery: t.Object({
    object_category: t.Optional(t.String()),
    subject: t.Optional(t.Array(t.String())),
    background: t.Optional(t.Array(t.String())),
    subject_category: t.Optional(t.String({ default: 'gene' })),
    max_p_value: t.Optional(t.String({ default: '0.05' })),
    ontology: t.Optional(t.String()),
    taxon: t.Optional(t.String()),
  }),
  get_entity_set_anatomy_slimmerQuery: t.Object({
    subject: t.Array(t.String()),
    slim: t.Array(t.String()),
    exclude_automatic_assertions: t.Optional(t.Boolean({ default: false })),
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_entity_set_function_slimmerQuery: t.Object({
    relationship_type: t.Optional(
      t.UnionEnum(['involved_in', 'acts_upstream_of_or_within'], {
        default: 'acts_upstream_of_or_within',
      }),
    ),
    subject: t.Array(t.String()),
    slim: t.Array(t.String()),
    exclude_automatic_assertions: t.Optional(t.Boolean({ default: false })),
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_entity_set_phenotype_slimmerQuery: t.Object({
    subject: t.Array(t.String()),
    slim: t.Array(t.String()),
    exclude_automatic_assertions: t.Optional(t.Boolean({ default: false })),
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type BioentitysetModel = {
  [k in keyof typeof BioentitysetModel]: UnwrapSchema<(typeof BioentitysetModel)[k]>
}
