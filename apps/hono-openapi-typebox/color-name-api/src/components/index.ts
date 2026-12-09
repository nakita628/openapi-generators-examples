import { Type, type Static } from 'typebox'

export const ListDescriptionSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'The title of the color name list' })),
    description: Type.Optional(
      Type.String({ description: 'A description of the color name list' }),
    ),
    url: Type.Optional(Type.String({ description: 'API endpoint to get the colors of the list' })),
    source: Type.Optional(Type.String({ description: 'URL to the source of the color name list' })),
    key: Type.Optional(
      Type.String({ description: 'Reference key of the color name list in the API' }),
    ),
    license: Type.Optional(Type.String({ description: 'License of the given color name list' })),
    colorCount: Type.Optional(Type.Integer({ description: 'Amount of colors in the list' })),
  },
  { ref: 'listDescription' },
)

export type ListDescription = Static<typeof ListDescriptionSchema>

export const ColorBasicSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      description: 'Name of the closest color relative to the hex value provided',
    }),
    hex: Type.String({
      pattern: '^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$',
      description: 'Hex value of the color (can differ from the requested hex value)',
    }),
    rgb: Type.Object(
      {
        r: Type.Integer({ minimum: 0, maximum: 255 }),
        g: Type.Integer({ minimum: 0, maximum: 255 }),
        b: Type.Integer({ minimum: 0, maximum: 255 }),
      },
      { description: 'RGB values' },
    ),
    hsl: Type.Object(
      {
        h: Type.Number({ minimum: 0, maximum: 360 }),
        s: Type.Number({ minimum: 0, maximum: 100 }),
        l: Type.Number({ minimum: 0, maximum: 100 }),
      },
      {
        description:
          'HSL values. Saturation and lightness are percentages on a 0-100 scale (e.g., 50% as `50`).',
      },
    ),
    lab: Type.Object(
      {
        l: Type.Number({ minimum: 0, maximum: 100 }),
        a: Type.Number({ minimum: -128, maximum: 127 }),
        b: Type.Number({ minimum: -128, maximum: 127 }),
      },
      { description: 'LAB values' },
    ),
    luminance: Type.Number({ minimum: 0, description: 'Luminance value' }),
    luminanceWCAG: Type.Number({ minimum: 0, description: 'Luminance value according to WCAG' }),
    bestContrast: Type.Optional(
      Type.Union([Type.Literal('black'), Type.Literal('white')], {
        description: "The best contrasting color ('black' or 'white') for text on this color",
      }),
    ),
    tagline: Type.Optional(
      Type.String({
        description:
          'A one-line description of the color name. Only on colors from the `default`, `bestOf`\nand `short` lists, and only for names that have one. The same taglines are shown on names.color.pizza.\n',
        examples: ['Dark ocean depths where the siren songs are all minor keys.'],
      }),
    ),
    swatchImg: Type.Object(
      {
        svgNamed: Type.String({
          format: 'uri',
          description: 'URL to SVG representation of the color with the name',
        }),
        svg: Type.String({
          format: 'uri',
          description: 'URL to SVG representation of the color without the name',
        }),
      },
      { description: 'SVG representation of the color' },
    ),
  },
  { ref: 'colorBasic' },
)

export type ColorBasic = Static<typeof ColorBasicSchema>

export const ColorDescriptionSchema = Type.Object(
  {
    nouns: Type.Array(Type.String(), {
      description: 'Color names, best fit first',
      examples: [['blue', 'navy']],
    }),
    adjectives: Type.Array(Type.String(), {
      description: 'Adjectives, the best fit first; the rest are not ranked',
      examples: [['deep', 'rich', 'dark', 'dim', 'somber']],
    }),
    meanings: Type.Array(Type.String(), {
      description: 'Symbolic associations',
      examples: [['trust', 'responsibility', 'honesty']],
    }),
    effects: Type.Array(Type.String(), {
      description: 'Perceptual or behavioral effects',
      examples: [['calm', 'reassure', 'signal authority']],
    }),
    usage: Type.Array(Type.String(), {
      description: 'Contexts, industries and themes the color fits',
      examples: [['security', 'finance', 'technology']],
    }),
    temperature: Type.Object(
      {
        value: Type.Number({ description: 'Temperature in Kelvin', examples: [10000] }),
        descriptive: Type.Array(Type.String(), { examples: [['very cool']] }),
      },
      { description: 'The closest correlated color temperature' },
    ),
  },
  {
    ref: 'colorDescription',
    description:
      'Words describing the requested color (`requestedHex`, not the matched name), from\n[color-description](https://github.com/words/color-description). Only added when\n`description=true`. The dataset is English, and its meanings, effects and usage\nare subjective and written from a western perspective.\n',
  },
)

export type ColorDescription = Static<typeof ColorDescriptionSchema>

export const ColorExtensionSchema = Type.Object(
  {
    requestedHex: Type.String({ description: 'The hex value that was requested by the user' }),
    distance: Type.Number({
      description:
        'The distance between the requested hex value and the closest color (0 = exact match)',
    }),
    description: Type.Optional(ColorDescriptionSchema),
  },
  { ref: 'colorExtension' },
)

export type ColorExtension = Static<typeof ColorExtensionSchema>

export const ColorSchema = Type.Intersect([ColorBasicSchema, ColorExtensionSchema], {
  ref: 'color',
})

export type Color = Static<typeof ColorSchema>

export const PossibleListsSchema = Type.Union(
  [
    Type.Literal('default'),
    Type.Literal('bestOf'),
    Type.Literal('short'),
    Type.Literal('wikipedia'),
    Type.Literal('french'),
    Type.Literal('spanish'),
    Type.Literal('german'),
    Type.Literal('ridgway'),
    Type.Literal('risograph'),
    Type.Literal('basic'),
    Type.Literal('chineseTraditional'),
    Type.Literal('html'),
    Type.Literal('japaneseTraditional'),
    Type.Literal('leCorbusier'),
    Type.Literal('nbsIscc'),
    Type.Literal('ntc'),
    Type.Literal('osxcrayons'),
    Type.Literal('ral'),
    Type.Literal('sanzoWadaI'),
    Type.Literal('thesaurus'),
    Type.Literal('werner'),
    Type.Literal('windows'),
    Type.Literal('x11'),
    Type.Literal('xkcd'),
  ],
  { ref: 'possibleLists', description: 'Predefined color lists. Names are case-sensitive.' },
)

export type PossibleLists = Static<typeof PossibleListsSchema>

export const SocketColorResponseSchema = Type.Object(
  {
    paletteTitle: Type.Optional(Type.String()),
    list: Type.Optional(PossibleListsSchema),
    colors: Type.Optional(Type.Array(ColorBasicSchema)),
  },
  { ref: 'socketColorResponse' },
)

export type SocketColorResponse = Static<typeof SocketColorResponseSchema>

export const ErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object({ status: Type.Optional(Type.Number()), message: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'error', examples: [{ error: { status: 404, message: 'Not Found' } }] },
)

export type Error = Static<typeof ErrorSchema>
