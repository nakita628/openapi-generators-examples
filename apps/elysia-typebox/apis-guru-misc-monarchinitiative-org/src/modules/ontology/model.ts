import { t, type UnwrapSchema } from 'elysia'

export const OntologyModel = {
  get_ontology_terms_shared_ancestorParams: t.Object({ subject: t.String(), object: t.String() }),
  get_ontology_subsetParams: t.Object({ id: t.String() }),
  get_ontology_termParams: t.Object({ id: t.String() }),
  get_ontology_term_graphParams: t.Object({ id: t.String() }),
  get_ontology_term_graphQuery: t.Object({
    graph_type: t.Optional(
      t.UnionEnum(
        [
          'topology_graph',
          'regulates_transitivity_graph',
          'neighborhood_graph',
          'neighborhood_limited_graph',
        ],
        { default: 'topology_graph' },
      ),
    ),
  }),
  get_ontology_term_subgraphParams: t.Object({ id: t.String() }),
  get_ontology_term_subgraphQuery: t.Object({
    cnode: t.Optional(t.Array(t.String())),
    include_ancestors: t.Optional(t.Boolean({ default: true })),
    include_descendants: t.Optional(t.Boolean()),
    relation: t.Optional(t.Array(t.String(), { default: ['subClassOf', 'BFO:0000050'] })),
    include_meta: t.Optional(t.Boolean({ default: false })),
  }),
  get_ontology_term_subsetsParams: t.Object({ id: t.String() }),
} as const

export type OntologyModel = {
  [k in keyof typeof OntologyModel]: UnwrapSchema<(typeof OntologyModel)[k]>
}
