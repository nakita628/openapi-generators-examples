import { t, type UnwrapSchema } from 'elysia'

export const TranslateFileModel = {
  postTranslate_fileBody: t.String({ example: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx' }),
} as const

export type TranslateFileModel = {
  [k in keyof typeof TranslateFileModel]: UnwrapSchema<(typeof TranslateFileModel)[k]>
}
