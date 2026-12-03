import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  transportation_incentives_laws_categoriesParams: t.Object({
    output_format: t.UnionEnum(['json', 'xml'], { default: 'json' }),
  }),
  transportation_incentives_laws_categoriesQuery: t.Object({
    api_key: t.String({ default: 'DEMO_KEY' }),
    type: t.Optional(
      t.UnionEnum(['tech', 'user', 'regulation', 'incentive'], { default: undefined }),
    ),
  }),
  transportation_incentives_laws_pocsParams: t.Object({
    output_format: t.UnionEnum(['json', 'xml'], { default: 'json' }),
  }),
  transportation_incentives_laws_pocsQuery: t.Object({
    api_key: t.String({ default: 'DEMO_KEY' }),
    jurisdiction: t.String(),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
