import { t, type UnwrapSchema } from 'elysia'

export const SimModel = {
  get_sim_compareQuery: t.Object({
    is_feature_set: t.Optional(t.Boolean({ default: true })),
    metric: t.Optional(
      t.UnionEnum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'], {
        default: 'phenodigm',
      }),
    ),
    ref_id: t.Optional(t.Array(t.String(), { default: [] })),
    query_id: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  get_annotation_scoreQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    absent_id: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  get_sim_searchQuery: t.Object({
    is_feature_set: t.Optional(t.Boolean({ default: true })),
    metric: t.Optional(
      t.UnionEnum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'], {
        default: 'phenodigm',
      }),
    ),
    id: t.Optional(t.Array(t.String(), { default: [] })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    taxon: t.Optional(t.String()),
  }),
} as const

export type SimModel = { [k in keyof typeof SimModel]: UnwrapSchema<(typeof SimModel)[k]> }
