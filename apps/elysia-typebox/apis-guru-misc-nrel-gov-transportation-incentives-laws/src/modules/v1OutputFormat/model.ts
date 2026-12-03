import { t, type UnwrapSchema } from 'elysia'

export const V1OutputFormatModel = {
  transportation_incentives_laws_allParams: t.Object({
    output_format: t.UnionEnum(['json', 'xml', 'csv'], { default: 'json' }),
  }),
  transportation_incentives_laws_allQuery: t.Object({
    api_key: t.String({ default: 'DEMO_KEY' }),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    jurisdiction: t.Optional(t.String()),
    technology: t.Optional(t.String()),
    incentive_type: t.Optional(t.String()),
    regulation_type: t.Optional(t.String()),
    user_type: t.Optional(t.String()),
    poc: t.Optional(t.Boolean({ default: false })),
    recent: t.Optional(t.Boolean({ default: false })),
    expired: t.Optional(t.Boolean({ default: false })),
    law_type: t.Optional(t.String()),
    keyword: t.Optional(t.String()),
    local: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type V1OutputFormatModel = {
  [k in keyof typeof V1OutputFormatModel]: UnwrapSchema<(typeof V1OutputFormatModel)[k]>
}
