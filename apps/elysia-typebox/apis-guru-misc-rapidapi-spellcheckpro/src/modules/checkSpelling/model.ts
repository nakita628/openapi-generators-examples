import { t, type UnwrapSchema } from 'elysia'

export const CheckSpellingModel = {
  checkSpellingRussianHeaders: t.Object({
    'x-rapidapi-key': t.Optional(t.String({ example: '' })),
  }),
  checkSpellingRussianBody: t.Object({
    lang_code: t.Optional(t.String({ example: 'ru' })),
    text: t.Optional(t.String({ example: 'Добрый вее!' })),
  }),
} as const

export type CheckSpellingModel = {
  [k in keyof typeof CheckSpellingModel]: UnwrapSchema<(typeof CheckSpellingModel)[k]>
}
