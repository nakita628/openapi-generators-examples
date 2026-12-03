import { t } from 'elysia'

export const ColorSchema = t.Object({
  distance: t.Optional(t.Number()),
  hex: t.Optional(t.String()),
  hsl: t.Optional(
    t.Object({ h: t.Optional(t.Number()), l: t.Optional(t.Number()), s: t.Optional(t.Number()) }),
  ),
  lab: t.Optional(
    t.Object({ a: t.Optional(t.Number()), b: t.Optional(t.Number()), l: t.Optional(t.Number()) }),
  ),
  luminance: t.Optional(t.Number()),
  luminanceWCAG: t.Optional(t.Number()),
  name: t.Optional(t.String()),
  requestedHex: t.Optional(t.String()),
  rgb: t.Optional(
    t.Object({
      b: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      g: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      r: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  svg: t.Optional(t.String()),
  svgNamed: t.Optional(t.String()),
  swatchImg: t.Optional(t.Object({})),
})

export const ColorBaseSchema = t.Object({
  hex: t.Optional(t.String()),
  hsl: t.Optional(
    t.Object({ h: t.Optional(t.Number()), l: t.Optional(t.Number()), s: t.Optional(t.Number()) }),
  ),
  lab: t.Optional(
    t.Object({ a: t.Optional(t.Number()), b: t.Optional(t.Number()), l: t.Optional(t.Number()) }),
  ),
  luminance: t.Optional(t.Number()),
  luminanceWCAG: t.Optional(t.Number()),
  name: t.Optional(t.String()),
  rgb: t.Optional(
    t.Object({
      b: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      g: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      r: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  swatchImg: t.Optional(
    t.Object({ svg: t.Optional(t.String()), svgNamed: t.Optional(t.String()) }),
  ),
})

export const ErrorSchema = t.Object({
  message: t.Optional(t.String()),
  status: t.Optional(t.String()),
})

export const ListDescriptionSchema = t.Object({
  colorCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  key: t.Optional(t.String()),
  license: t.Optional(t.String()),
  source: t.Optional(t.String()),
  title: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const PossibleListsSchema = t.UnionEnum(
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
)
