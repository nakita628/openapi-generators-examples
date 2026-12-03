import { t, type UnwrapSchema } from 'elysia'

export const RegionsModel = {
  getRegionsBySource_languageParams: t.Object({ source_language: t.Literal('en') }),
  getRegionsBySource_languageHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
} as const

export type RegionsModel = {
  [k in keyof typeof RegionsModel]: UnwrapSchema<(typeof RegionsModel)[k]>
}
