import { t } from 'elysia'

export const ListDescriptionSchema = t.Object({
  title: t.Optional(t.String({ description: 'The title of the color name list' })),
  description: t.Optional(t.String({ description: 'A description of the color name list' })),
  url: t.Optional(t.String({ description: 'API endpoint to get the colors of the list' })),
  source: t.Optional(t.String({ description: 'URL to the source of the color name list' })),
  key: t.Optional(t.String({ description: 'Reference key of the color name list in the API' })),
  license: t.Optional(t.String({ description: 'License of the given color name list' })),
  colorCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Amount of colors in the list' }),
  ),
})

export const ColorBasicSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      description: 'Name of the closest color relative to the hex value provided',
    }),
    hex: t.String({
      pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$',
      description: 'Hex value of the color (can differ from the requested hex value)',
    }),
    rgb: t.Object(
      {
        r: t.Integer({ minimum: 0, maximum: 255 }),
        g: t.Integer({ minimum: 0, maximum: 255 }),
        b: t.Integer({ minimum: 0, maximum: 255 }),
      },
      { title: 'RGB', description: 'RGB values' },
    ),
    hsl: t.Object(
      {
        h: t.Number({ minimum: 0, maximum: 360 }),
        s: t.Number({ minimum: 0, maximum: 100 }),
        l: t.Number({ minimum: 0, maximum: 100 }),
      },
      {
        title: 'HSL',
        description:
          'HSL values. Saturation and lightness are percentages on a 0-100 scale (e.g., 50% as `50`).',
      },
    ),
    lab: t.Object(
      {
        l: t.Number({ minimum: 0, maximum: 100 }),
        a: t.Number({ minimum: -128, maximum: 127 }),
        b: t.Number({ minimum: -128, maximum: 127 }),
      },
      { title: 'LAB', description: 'LAB values' },
    ),
    luminance: t.Number({ minimum: 0, description: 'Luminance value' }),
    luminanceWCAG: t.Number({ minimum: 0, description: 'Luminance value according to WCAG' }),
    bestContrast: t.Optional(
      t.UnionEnum(['black', 'white'], {
        description: "The best contrasting color ('black' or 'white') for text on this color",
        default: undefined,
      }),
    ),
    tagline: t.Optional(
      t.String({
        example: 'Dark ocean depths where the siren songs are all minor keys.',
        description:
          'A one-line description of the color name. Only on colors from the `default`, `bestOf`\nand `short` lists, and only for names that have one. The same taglines are shown on names.color.pizza.\n',
      }),
    ),
    swatchImg: t.Object(
      {
        svgNamed: t.String({
          format: 'uri',
          description: 'URL to SVG representation of the color with the name',
        }),
        svg: t.String({
          format: 'uri',
          description: 'URL to SVG representation of the color without the name',
        }),
      },
      { title: 'SwatchImage', description: 'SVG representation of the color' },
    ),
  },
  { title: 'ColorBasic' },
)

export const ColorDescriptionSchema = t.Object(
  {
    nouns: t.Array(t.String(), {
      example: ['blue', 'navy'],
      description: 'Color names, best fit first',
    }),
    adjectives: t.Array(t.String(), {
      example: ['deep', 'rich', 'dark', 'dim', 'somber'],
      description: 'Adjectives, the best fit first; the rest are not ranked',
    }),
    meanings: t.Array(t.String(), {
      example: ['trust', 'responsibility', 'honesty'],
      description: 'Symbolic associations',
    }),
    effects: t.Array(t.String(), {
      example: ['calm', 'reassure', 'signal authority'],
      description: 'Perceptual or behavioral effects',
    }),
    usage: t.Array(t.String(), {
      example: ['security', 'finance', 'technology'],
      description: 'Contexts, industries and themes the color fits',
    }),
    temperature: t.Object(
      {
        value: t.Number({ example: 10000, description: 'Temperature in Kelvin' }),
        descriptive: t.Array(t.String(), { example: ['very cool'] }),
      },
      { title: 'ColorTemperature', description: 'The closest correlated color temperature' },
    ),
  },
  {
    title: 'ColorDescription',
    description:
      'Words describing the requested color (`requestedHex`, not the matched name), from\n[color-description](https://github.com/words/color-description). Only added when\n`description=true`. The dataset is English, and its meanings, effects and usage\nare subjective and written from a western perspective.\n',
  },
)

export const ColorExtensionSchema = t.Object(
  {
    requestedHex: t.String({ description: 'The hex value that was requested by the user' }),
    distance: t.Number({
      description:
        'The distance between the requested hex value and the closest color (0 = exact match)',
    }),
    description: t.Optional(ColorDescriptionSchema),
  },
  { title: 'ColorExtension' },
)

export const ColorSchema = t.Intersect([ColorBasicSchema, ColorExtensionSchema], { title: 'Color' })

export const PossibleListsSchema = t.UnionEnum(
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
)

export const SocketColorResponseSchema = t.Object({
  paletteTitle: t.Optional(t.String()),
  list: t.Optional(PossibleListsSchema),
  colors: t.Optional(t.Array(ColorBasicSchema)),
})

export const ErrorSchema = t.Object(
  {
    error: t.Optional(
      t.Object(
        { status: t.Optional(t.Number()), message: t.Optional(t.String()) },
        { title: 'ErrorDetails' },
      ),
    ),
  },
  { example: { error: { status: 404, message: 'Not Found' } }, title: 'Error' },
)
