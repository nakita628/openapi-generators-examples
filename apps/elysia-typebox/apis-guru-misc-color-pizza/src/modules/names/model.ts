import { t, type UnwrapSchema } from 'elysia'
import { ColorSchema } from '../../components/schemas'

export const NamesModel = {
  getNamesQuery: t.Object({
    name: t.String(),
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
  }),
  getNamesResponse200: t.Object({
    colors: t.Optional(t.Array(ColorSchema)),
    paletteTitle: t.Optional(t.String()),
  }),
} as const

export type NamesModel = { [k in keyof typeof NamesModel]: UnwrapSchema<(typeof NamesModel)[k]> }
