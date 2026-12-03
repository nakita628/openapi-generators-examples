import { t, type UnwrapSchema } from 'elysia'
import { ColorSchema } from '../../components/schemas'

export const RootModel = {
  getQuery: t.Object({
    list: t.Optional(
      t.UnionEnum(
        [
          'default',
          'bestOf',
          'wikipedia',
          'french',
          'ridgway',
          'risograph',
          'basic',
          'chineseTraditional',
          'html',
          'japaneseTraditional',
          'leCorbusier',
          'nbsIscc',
          'ntc',
          'osxcrayons',
          'ral',
          'sanzoWadaI',
          'thesaurus',
          'werner',
          'windows',
          'x11',
          'xkcd',
        ],
        { default: undefined },
      ),
    ),
    values: t.Optional(t.String()),
    noduplicates: t.Optional(t.Boolean()),
  }),
  getResponse200: t.Object({
    colors: t.Optional(t.Array(ColorSchema)),
    paletteTitle: t.Optional(t.String()),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
