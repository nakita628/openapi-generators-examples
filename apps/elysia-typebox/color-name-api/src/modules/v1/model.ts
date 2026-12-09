import { t, type UnwrapSchema } from 'elysia'
import { ColorSchema, ColorBasicSchema, ListDescriptionSchema } from '../../components/schemas'

export const V1Model = {
  getColorNamesQuery: t.Object({
    list: t.Optional(
      t.UnionEnum(
        [
          'default',
          'bestOf',
          'short',
          'wikipedia',
          'french',
          'spanish',
          'german',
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
        { description: 'Predefined color lists. Names are case-sensitive.', default: undefined },
      ),
    ),
    values: t.Optional(t.String()),
    noduplicates: t.Optional(t.Boolean()),
    goodnamesonly: t.Optional(t.Boolean()),
    description: t.Optional(t.Boolean()),
  }),
  getColorNamesHeaders: t.Object({ 'x-referrer': t.Optional(t.String()) }),
  getColorNamesResponse200: t.Object(
    {
      colors: t.Optional(t.Array(ColorSchema)),
      paletteTitle: t.Optional(
        t.String({
          description:
            'A creatively generated name for the color palette when multiple colors are requested',
        }),
      ),
    },
    { title: 'ColorResponse' },
  ),
  searchColorsByNameQuery: t.Object({
    name: t.Optional(t.String({ minLength: 3 })),
    list: t.Optional(
      t.UnionEnum(
        [
          'default',
          'bestOf',
          'short',
          'wikipedia',
          'french',
          'spanish',
          'german',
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
        { description: 'Predefined color lists. Names are case-sensitive.', default: undefined },
      ),
    ),
  }),
  searchColorsByNameResponse200: t.Object(
    {
      colors: t.Optional(
        t.Array(ColorBasicSchema, { description: 'Array of colors matching the search term' }),
      ),
    },
    { title: 'ColorNameSearchResponse' },
  ),
  getColorListsQuery: t.Object({
    list: t.Optional(
      t.UnionEnum(
        [
          'default',
          'bestOf',
          'short',
          'wikipedia',
          'french',
          'spanish',
          'german',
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
        { description: 'Predefined color lists. Names are case-sensitive.', default: undefined },
      ),
    ),
  }),
  getColorListsResponse200: t.Union(
    [
      t.Object(
        {
          availableColorNameLists: t.Optional(
            t.Array(t.String(), { description: 'Array of all available list keys' }),
          ),
          listDescriptions: t.Optional(
            t.Object(
              {
                default: t.Optional(ListDescriptionSchema),
                bestOf: t.Optional(ListDescriptionSchema),
              },
              {
                title: 'ListDescriptions',
                description: 'Object containing descriptions for each list',
              },
            ),
          ),
        },
        { title: 'AllColorLists' },
      ),
      ListDescriptionSchema,
    ],
    { title: 'ColorListsResponse' },
  ),
  getColorSwatchQuery: t.Object({
    color: t.String({ pattern: '^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$' }),
    name: t.Optional(t.String()),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
