import { t, type UnwrapSchema } from 'elysia'

export const TranslateModel = {
  postTranslateBody: t.String({ example: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx' }),
} as const

export type TranslateModel = {
  [k in keyof typeof TranslateModel]: UnwrapSchema<(typeof TranslateModel)[k]>
}
