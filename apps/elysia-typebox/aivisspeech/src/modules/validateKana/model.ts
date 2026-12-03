import { t, type UnwrapSchema } from 'elysia'

export const ValidateKanaModel = {
  validate_kanaQuery: t.Object({
    text: t.String({ title: 'Text', description: '判定する対象の文字列' }),
  }),
  validate_kanaResponse200: t.Boolean({ title: 'Response Validate Kana Validate Kana Post' }),
} as const

export type ValidateKanaModel = {
  [k in keyof typeof ValidateKanaModel]: UnwrapSchema<(typeof ValidateKanaModel)[k]>
}
