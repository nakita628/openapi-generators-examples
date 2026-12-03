import { t, type UnwrapSchema } from 'elysia'

export const KeywordModel = {
  getKeywordByKeywordIdParams: t.Object({ keywordId: t.Number({ example: 1 }) }),
} as const

export type KeywordModel = {
  [k in keyof typeof KeywordModel]: UnwrapSchema<(typeof KeywordModel)[k]>
}
