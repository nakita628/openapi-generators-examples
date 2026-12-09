import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
})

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
})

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
}).annotate({
  description:
    'Words describing the requested color (`requestedHex`, not the matched name), from\n[color-description](https://github.com/words/color-description). Only added when\n`description=true`. The dataset is English, and its meanings, effects and usage\nare subjective and written from a western perspective.\n',
})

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
})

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
})()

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
]).annotate({ description: 'Predefined color lists. Names are case-sensitive.' })

export type PossibleLists = Schema.Schema.Type<typeof PossibleListsSchema>

export const SocketColorResponseSchema = Schema.Struct({
  paletteTitle: Schema.optionalKey(Schema.String),
  list: Schema.optionalKey(PossibleListsSchema),
  colors: Schema.optionalKey(Schema.Array(ColorBasicSchema)),
})

export type SocketColorResponse = Schema.Schema.Type<typeof SocketColorResponseSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Number),
      message: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ error: { status: 404, message: 'Not Found' } }] })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const getHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Color Name API'] })),
      version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['v1'] })),
      description: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['API for getting human-friendly names for hex colors'],
        }),
      ),
      endpoints: Schema.optionalKey(
        Schema.Struct({
          colors: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/v1/?values=ff0000,00ff00'] }),
          ),
          colorsByPath: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/v1/ff0000,00ff00'] }),
          ),
          names: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/v1/names/:query'] }),
          ),
          lists: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/v1/lists/'] })),
          swatch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/v1/swatch/?color=ff0000&name=Red'] }),
          ),
          docs: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/v1/docs/'] })),
          health: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/health'] })),
        }),
      ),
      documentation: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/openapi.yaml'] }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://github.com/meodai/color-name-api'],
        }),
      ),
    }),
  ),
})

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literal('ok').annotate({ jsonSchemaExamples: ['ok'] })),
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-12-08T10:30:00.000Z'] }),
      ),
    }),
  ),
})

export const getV1DocsIndexHandler = defineHandler({})

export const getV1IndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      list: Schema.optionalKey(PossibleListsSchema),
      values: Schema.optionalKey(Schema.String),
      noduplicates: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      goodnamesonly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-referrer': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      colors: Schema.optionalKey(Schema.Array(ColorSchema)),
      paletteTitle: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A creatively generated name for the color palette when multiple colors are requested',
        }),
      ),
    }),
  ),
})

export const getV1NamesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
        ),
      ),
      list: Schema.optionalKey(PossibleListsSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      colors: Schema.optionalKey(
        Schema.Array(ColorBasicSchema).annotate({
          description: 'Array of colors matching the search term',
        }),
      ),
    }),
  ),
})

export const getV1ListsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ list: Schema.optionalKey(PossibleListsSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        availableColorNameLists: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ description: 'Array of all available list keys' }),
        ),
        listDescriptions: Schema.optionalKey(
          Schema.Struct({
            default: Schema.optionalKey(ListDescriptionSchema),
            bestOf: Schema.optionalKey(ListDescriptionSchema),
          }).annotate({ description: 'Object containing descriptions for each list' }),
        ),
      }),
      ListDescriptionSchema,
    ]),
  ),
})

export const getV1SwatchIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      color: Schema.String.check(Schema.isPattern(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
})
