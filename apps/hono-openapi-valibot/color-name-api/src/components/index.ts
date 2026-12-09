import * as v from 'valibot'

export const ListDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description('The title of the color name list')),
      description: v.pipe(v.string(), v.description('A description of the color name list')),
      url: v.pipe(v.string(), v.description('API endpoint to get the colors of the list')),
      source: v.pipe(v.string(), v.description('URL to the source of the color name list')),
      key: v.pipe(v.string(), v.description('Reference key of the color name list in the API')),
      license: v.pipe(v.string(), v.description('License of the given color name list')),
      colorCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount of colors in the list'),
      ),
    }),
  ),
  v.metadata({ ref: 'listDescription' }),
)

export type ListDescription = v.InferOutput<typeof ListDescriptionSchema>

export const ColorBasicSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Name of the closest color relative to the hex value provided'),
    ),
    hex: v.pipe(
      v.pipe(v.string(), v.regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)),
      v.description('Hex value of the color (can differ from the requested hex value)'),
    ),
    rgb: v.pipe(
      v.object({
        r: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
        g: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
        b: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
      }),
      v.description('RGB values'),
    ),
    hsl: v.pipe(
      v.object({
        h: v.pipe(v.number(), v.minValue(0), v.maxValue(360)),
        s: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        l: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
      }),
      v.description(
        'HSL values. Saturation and lightness are percentages on a 0-100 scale (e.g., 50% as `50`).',
      ),
    ),
    lab: v.pipe(
      v.object({
        l: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        a: v.pipe(v.number(), v.minValue(-128), v.maxValue(127)),
        b: v.pipe(v.number(), v.minValue(-128), v.maxValue(127)),
      }),
      v.description('LAB values'),
    ),
    luminance: v.pipe(v.pipe(v.number(), v.minValue(0)), v.description('Luminance value')),
    luminanceWCAG: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('Luminance value according to WCAG'),
    ),
    bestContrast: v.optional(
      v.pipe(
        v.picklist(['black', 'white']),
        v.description("The best contrasting color ('black' or 'white') for text on this color"),
      ),
    ),
    tagline: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A one-line description of the color name. Only on colors from the `default`, `bestOf`\nand `short` lists, and only for names that have one. The same taglines are shown on names.color.pizza.\n',
        ),
        v.metadata({ examples: ['Dark ocean depths where the siren songs are all minor keys.'] }),
      ),
    ),
    swatchImg: v.pipe(
      v.object({
        svgNamed: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL to SVG representation of the color with the name'),
        ),
        svg: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL to SVG representation of the color without the name'),
        ),
      }),
      v.description('SVG representation of the color'),
    ),
  }),
  v.metadata({ ref: 'colorBasic' }),
)

export type ColorBasic = v.InferOutput<typeof ColorBasicSchema>

export const ColorDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      nouns: v.pipe(
        v.array(v.string()),
        v.description('Color names, best fit first'),
        v.metadata({ examples: [['blue', 'navy']] }),
      ),
      adjectives: v.pipe(
        v.array(v.string()),
        v.description('Adjectives, the best fit first; the rest are not ranked'),
        v.metadata({ examples: [['deep', 'rich', 'dark', 'dim', 'somber']] }),
      ),
      meanings: v.pipe(
        v.array(v.string()),
        v.description('Symbolic associations'),
        v.metadata({ examples: [['trust', 'responsibility', 'honesty']] }),
      ),
      effects: v.pipe(
        v.array(v.string()),
        v.description('Perceptual or behavioral effects'),
        v.metadata({ examples: [['calm', 'reassure', 'signal authority']] }),
      ),
      usage: v.pipe(
        v.array(v.string()),
        v.description('Contexts, industries and themes the color fits'),
        v.metadata({ examples: [['security', 'finance', 'technology']] }),
      ),
      temperature: v.pipe(
        v.object({
          value: v.pipe(
            v.number(),
            v.description('Temperature in Kelvin'),
            v.metadata({ examples: [10000] }),
          ),
          descriptive: v.pipe(v.array(v.string()), v.metadata({ examples: [['very cool']] })),
        }),
        v.description('The closest correlated color temperature'),
      ),
    }),
    v.description(
      'Words describing the requested color (`requestedHex`, not the matched name), from\n[color-description](https://github.com/words/color-description). Only added when\n`description=true`. The dataset is English, and its meanings, effects and usage\nare subjective and written from a western perspective.\n',
    ),
  ),
  v.metadata({ ref: 'colorDescription' }),
)

export type ColorDescription = v.InferOutput<typeof ColorDescriptionSchema>

export const ColorExtensionSchema = v.pipe(
  v.object({
    requestedHex: v.pipe(v.string(), v.description('The hex value that was requested by the user')),
    distance: v.pipe(
      v.number(),
      v.description(
        'The distance between the requested hex value and the closest color (0 = exact match)',
      ),
    ),
    description: v.optional(ColorDescriptionSchema),
  }),
  v.metadata({ ref: 'colorExtension' }),
)

export type ColorExtension = v.InferOutput<typeof ColorExtensionSchema>

export const ColorSchema = v.pipe(
  v.intersect([ColorBasicSchema, ColorExtensionSchema]),
  v.metadata({ ref: 'color' }),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const PossibleListsSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Predefined color lists. Names are case-sensitive.'),
  ),
  v.metadata({ ref: 'possibleLists' }),
)

export type PossibleLists = v.InferOutput<typeof PossibleListsSchema>

export const SocketColorResponseSchema = v.pipe(
  v.partial(
    v.object({
      paletteTitle: v.string(),
      list: PossibleListsSchema,
      colors: v.array(ColorBasicSchema),
    }),
  ),
  v.metadata({ ref: 'socketColorResponse' }),
)

export type SocketColorResponse = v.InferOutput<typeof SocketColorResponseSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ error: v.partial(v.object({ status: v.number(), message: v.string() })) }),
    ),
    v.metadata({ examples: [{ error: { status: 404, message: 'Not Found' } }] }),
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>
