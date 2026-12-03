import { t, type UnwrapSchema } from 'elysia'

export const OntolModel = {
  get_ontol_identifier_resourceQuery: t.Object({ label: t.Array(t.String()) }),
  post_ontol_identifier_resourceQuery: t.Object({ label: t.Array(t.String()) }),
  get_information_content_resourceParams: t.Object({
    subject_category: t.String(),
    object_category: t.String(),
    subject_taxon: t.String(),
  }),
  get_information_content_resourceQuery: t.Object({ evidence: t.Optional(t.String()) }),
  get_ontol_labeler_resourceQuery: t.Object({ id: t.Array(t.String()) }),
  get_extract_ontology_subgraph_resourceParams: t.Object({
    node: t.String(),
    ontology: t.String(),
  }),
  get_extract_ontology_subgraph_resourceQuery: t.Object({
    cnode: t.Optional(t.Array(t.String())),
    include_ancestors: t.Optional(t.Boolean({ default: true })),
    include_descendants: t.Optional(t.Boolean()),
    relation: t.Optional(t.Array(t.String(), { default: ['subClassOf', 'BFO:0000050'] })),
    include_meta: t.Optional(t.Boolean({ default: false })),
  }),
  post_extract_ontology_subgraph_resourceParams: t.Object({
    node: t.String(),
    ontology: t.String(),
  }),
  post_extract_ontology_subgraph_resourceQuery: t.Object({
    cnode: t.Optional(t.Array(t.String())),
    include_ancestors: t.Optional(t.Boolean({ default: true })),
    include_descendants: t.Optional(t.Boolean()),
    relation: t.Optional(t.Array(t.String(), { default: ['subClassOf', 'BFO:0000050'] })),
    include_meta: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type OntolModel = { [k in keyof typeof OntolModel]: UnwrapSchema<(typeof OntolModel)[k]> }
