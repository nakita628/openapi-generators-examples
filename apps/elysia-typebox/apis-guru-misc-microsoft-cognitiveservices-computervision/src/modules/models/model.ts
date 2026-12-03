import { t, type UnwrapSchema } from 'elysia'

export const ModelsModel = {
  AnalyzeImageByDomainParams: t.Object({ model: t.String() }),
  AnalyzeImageByDomainQuery: t.Object({
    language: t.Optional(t.UnionEnum(['en', 'es', 'ja', 'pt', 'zh'], { default: 'en' })),
  }),
} as const

export type ModelsModel = { [k in keyof typeof ModelsModel]: UnwrapSchema<(typeof ModelsModel)[k]> }
