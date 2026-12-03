import { t, type UnwrapSchema } from 'elysia'

export const LanguagesModel = {
  getLanguagesResponse200: t.Array(
    t.Object({
      iso_639_1: t.Optional(t.String({ example: 'en' })),
      english_name: t.Optional(t.String({ example: 'English' })),
      name: t.Optional(t.String({ example: 'English' })),
    }),
  ),
} as const

export type LanguagesModel = {
  [k in keyof typeof LanguagesModel]: UnwrapSchema<(typeof LanguagesModel)[k]>
}
