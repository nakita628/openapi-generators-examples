import { Effect, Schema } from 'effect'

export const ListDescriptionSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the color name list' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the color name list' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'API endpoint to get the colors of the list' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to the source of the color name list' }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reference key of the color name list in the API' }),
  ),
  license: Schema.optionalKey(
    Schema.String.annotate({ description: 'License of the given color name list' }),
  ),
  colorCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Amount of colors in the list' }),
  ),
}).annotate({ identifier: 'listDescription' })

export type ListDescription = Schema.Schema.Type<typeof ListDescriptionSchema>

export const ColorBasicSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Name of the closest color relative to the hex value provided' }),
  hex: Schema.String.check(Schema.isPattern(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)).annotate({
    description: 'Hex value of the color (can differ from the requested hex value)',
  }),
  rgb: Schema.Struct({
    r: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(255),
    ),
    g: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(255),
    ),
    b: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(255),
    ),
  }).annotate({ description: 'RGB values' }),
  hsl: Schema.Struct({
    h: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(360)),
    s: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
    l: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
  }).annotate({
    description:
      'HSL values. Saturation and lightness are percentages on a 0-100 scale (e.g., 50% as `50`).',
  }),
  lab: Schema.Struct({
    l: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
    a: Schema.Number.check(Schema.isGreaterThanOrEqualTo(-128), Schema.isLessThanOrEqualTo(127)),
    b: Schema.Number.check(Schema.isGreaterThanOrEqualTo(-128), Schema.isLessThanOrEqualTo(127)),
  }).annotate({ description: 'LAB values' }),
  luminance: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Luminance value',
  }),
  luminanceWCAG: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Luminance value according to WCAG',
  }),
  bestContrast: Schema.optionalKey(
    Schema.Literals(['black', 'white']).annotate({
      description: "The best contrasting color ('black' or 'white') for text on this color",
    }),
  ),
  tagline: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A one-line description of the color name. Only on colors from the `default`, `bestOf`\nand `short` lists, and only for names that have one. The same taglines are shown on names.color.pizza.\n',
      jsonSchemaExamples: ['Dark ocean depths where the siren songs are all minor keys.'],
    }),
  ),
  swatchImg: Schema.Struct({
    svgNamed: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL to SVG representation of the color with the name',
    }),
    svg: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL to SVG representation of the color without the name',
    }),
  }).annotate({ description: 'SVG representation of the color' }),
}).annotate({ identifier: 'colorBasic' })

export type ColorBasic = Schema.Schema.Type<typeof ColorBasicSchema>

export const ColorDescriptionSchema = Schema.Struct({
  nouns: Schema.Array(Schema.String).annotate({
    description: 'Color names, best fit first',
    jsonSchemaExamples: [['blue', 'navy']],
  }),
  adjectives: Schema.Array(Schema.String).annotate({
    description: 'Adjectives, the best fit first; the rest are not ranked',
    jsonSchemaExamples: [['deep', 'rich', 'dark', 'dim', 'somber']],
  }),
  meanings: Schema.Array(Schema.String).annotate({
    description: 'Symbolic associations',
    jsonSchemaExamples: [['trust', 'responsibility', 'honesty']],
  }),
  effects: Schema.Array(Schema.String).annotate({
    description: 'Perceptual or behavioral effects',
    jsonSchemaExamples: [['calm', 'reassure', 'signal authority']],
  }),
  usage: Schema.Array(Schema.String).annotate({
    description: 'Contexts, industries and themes the color fits',
    jsonSchemaExamples: [['security', 'finance', 'technology']],
  }),
  temperature: Schema.Struct({
    value: Schema.Number.annotate({
      description: 'Temperature in Kelvin',
      jsonSchemaExamples: [10000],
    }),
    descriptive: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['very cool']] }),
  }).annotate({ description: 'The closest correlated color temperature' }),
})
  .annotate({
    description:
      'Words describing the requested color (`requestedHex`, not the matched name), from\n[color-description](https://github.com/words/color-description). Only added when\n`description=true`. The dataset is English, and its meanings, effects and usage\nare subjective and written from a western perspective.\n',
  })
  .annotate({ identifier: 'colorDescription' })

export type ColorDescription = Schema.Schema.Type<typeof ColorDescriptionSchema>

export const ColorExtensionSchema = Schema.Struct({
  requestedHex: Schema.String.annotate({
    description: 'The hex value that was requested by the user',
  }),
  distance: Schema.Number.annotate({
    description:
      'The distance between the requested hex value and the closest color (0 = exact match)',
  }),
  description: Schema.optionalKey(ColorDescriptionSchema),
}).annotate({ identifier: 'colorExtension' })

export type ColorExtension = Schema.Schema.Type<typeof ColorExtensionSchema>

export const ColorSchema = (() => {
  const M0 = ColorBasicSchema
  const M1 = ColorExtensionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'color' })

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const PossibleListsSchema = Schema.Literals([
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
])
  .annotate({ description: 'Predefined color lists. Names are case-sensitive.' })
  .annotate({ identifier: 'possibleLists' })

export type PossibleLists = Schema.Schema.Type<typeof PossibleListsSchema>

export const SocketColorResponseSchema = Schema.Struct({
  paletteTitle: Schema.optionalKey(Schema.String),
  list: Schema.optionalKey(PossibleListsSchema),
  colors: Schema.optionalKey(Schema.Array(ColorBasicSchema)),
}).annotate({ identifier: 'socketColorResponse' })

export type SocketColorResponse = Schema.Schema.Type<typeof SocketColorResponseSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Number),
      message: Schema.optionalKey(Schema.String),
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ error: { status: 404, message: 'Not Found' } }] })
  .annotate({ identifier: 'error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>
