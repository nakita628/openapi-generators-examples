import { t, type UnwrapSchema } from 'elysia'

export const StemmingModel = {
  listStemmingDictionariesResponse200: t.Object({
    dictionaries: t.Optional(
      t.Array(t.String(), { example: ['irregular-plurals', 'company-terms'] }),
    ),
  }),
  getStemmingDictionaryParams: t.Object({ dictionaryId: t.String() }),
  importStemmingDictionaryQuery: t.Object({ id: t.String() }),
  importStemmingDictionaryBody: t.String({
    example: '{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n',
  }),
} as const

export type StemmingModel = {
  [k in keyof typeof StemmingModel]: UnwrapSchema<(typeof StemmingModel)[k]>
}
