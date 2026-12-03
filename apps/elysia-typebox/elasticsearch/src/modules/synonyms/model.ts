import { t, type UnwrapSchema } from 'elysia'
import {
  TypesResultSchema,
  IndicesReloadSearchAnalyzersReloadResultSchema,
  SynonymsTypesSynonymRuleSchema,
  SynonymsTypesSynonymRuleReadSchema,
  SynonymsTypesSynonymStringSchema,
  SynonymsGetSynonymsSetsSynonymsSetItemSchema,
} from '../../components/schemas'

export const SynonymsModel = {
  synonymsGetSynonymParams: t.Object({ set_id: t.String() }),
  synonymsGetSynonymQuery: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 10 })),
    search_after: t.Optional(t.String()),
  }),
  synonymsGetSynonymResponse200: t.Object({
    count: t.Number({
      description: 'The total number of synonyms rules that the synonyms set contains.',
    }),
    synonyms_set: t.Array(SynonymsTypesSynonymRuleReadSchema, {
      description: 'Synonym rule details.',
    }),
  }),
  synonymsPutSynonymParams: t.Object({ set_id: t.String() }),
  synonymsPutSynonymQuery: t.Object({
    refresh: t.Optional(t.Boolean({ default: true })),
    append: t.Optional(t.Boolean({ default: false })),
  }),
  synonymsPutSynonymBody: t.Object({
    synonyms_set: t.Union(
      [SynonymsTypesSynonymRuleSchema, t.Array(SynonymsTypesSynonymRuleSchema)],
      { description: 'The synonym rules definitions for the synonyms set.' },
    ),
  }),
  synonymsPutSynonymResponse200: t.Object({
    result: TypesResultSchema,
    reload_analyzers_details: t.Optional(IndicesReloadSearchAnalyzersReloadResultSchema),
  }),
  synonymsDeleteSynonymParams: t.Object({ set_id: t.String() }),
  synonymsGetSynonymRuleParams: t.Object({ set_id: t.String(), rule_id: t.String() }),
  synonymsPutSynonymRuleParams: t.Object({ set_id: t.String(), rule_id: t.String() }),
  synonymsPutSynonymRuleQuery: t.Object({ refresh: t.Optional(t.Boolean({ default: true })) }),
  synonymsPutSynonymRuleBody: t.Object({ synonyms: SynonymsTypesSynonymStringSchema }),
  synonymsDeleteSynonymRuleParams: t.Object({ set_id: t.String(), rule_id: t.String() }),
  synonymsDeleteSynonymRuleQuery: t.Object({ refresh: t.Optional(t.Boolean({ default: true })) }),
  synonymsGetSynonymsSetsQuery: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 10 })),
  }),
  synonymsGetSynonymsSetsResponse200: t.Object({
    count: t.Number({ description: 'The total number of synonyms sets defined.' }),
    results: t.Array(SynonymsGetSynonymsSetsSynonymsSetItemSchema, {
      description:
        'The identifier and total number of defined synonym rules for each synonyms set.',
    }),
  }),
} as const

export type SynonymsModel = {
  [k in keyof typeof SynonymsModel]: UnwrapSchema<(typeof SynonymsModel)[k]>
}
