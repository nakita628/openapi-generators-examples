import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  get_autocompleteParams: t.Object({ term: t.String() }),
  get_autocompleteQuery: t.Object({
    fq: t.Optional(t.Array(t.String())),
    category: t.Optional(t.Array(t.String())),
    prefix: t.Optional(t.Array(t.String())),
    include_eqs: t.Optional(t.Boolean({ default: false })),
    boost_fx: t.Optional(t.Array(t.String())),
    boost_q: t.Optional(t.Array(t.String())),
    taxon: t.Optional(t.Array(t.String())),
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    start: t.Optional(t.String({ default: '0' })),
    highlight_class: t.Optional(t.String()),
    min_match: t.Optional(t.String()),
    exclude_groups: t.Optional(t.Boolean({ default: false })),
    minimal_tokenizer: t.Optional(t.Boolean({ default: false })),
  }),
  get_search_hpo_entitiesParams: t.Object({ term: t.String() }),
  get_search_hpo_entitiesQuery: t.Object({
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    start: t.Optional(t.String({ default: '0' })),
    phenotype_group: t.Optional(t.String()),
    phenotype_group_label: t.Optional(t.String()),
    anatomical_system: t.Optional(t.String()),
    anatomical_system_label: t.Optional(t.String()),
    highlight_class: t.Optional(t.String()),
  }),
  get_search_entitiesParams: t.Object({ term: t.String() }),
  get_search_entitiesQuery: t.Object({
    fq: t.Optional(t.Array(t.String())),
    category: t.Optional(t.Array(t.String())),
    prefix: t.Optional(t.Array(t.String())),
    include_eqs: t.Optional(t.Boolean({ default: false })),
    boost_fx: t.Optional(t.Array(t.String())),
    boost_q: t.Optional(t.Array(t.String())),
    taxon: t.Optional(t.Array(t.String())),
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    start: t.Optional(t.String({ default: '0' })),
    highlight_class: t.Optional(t.String()),
    min_match: t.Optional(t.String()),
    exclude_groups: t.Optional(t.Boolean({ default: false })),
    minimal_tokenizer: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
