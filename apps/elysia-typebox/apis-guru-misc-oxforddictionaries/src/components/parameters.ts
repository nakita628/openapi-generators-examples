import { t } from 'elysia'

export const AppIdParamsSchema = t.String({ default: '5037d509' })

export const AppKeyParamsSchema = t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })

export const EntriesWordIdParamsSchema = t.String({ default: 'ace' })

export const KeyValFiltersParamsSchema = t.String({
  default: 'grammaticalFeatures=singular,past;lexicalCategory=noun',
})

export const MonolingualLemmatronSourceLangParamsSchema = t.UnionEnum(
  ['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt'],
  { default: undefined },
)

export const MonolingualSourceLangParamsSchema = t.UnionEnum(
  ['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr'],
  { default: undefined },
)

export const MonolingualWordlistSourceLangParamsSchema = t.UnionEnum(
  ['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu'],
  { default: undefined },
)

export const ThesaurusSourceLangParamsSchema = t.Literal('en')
