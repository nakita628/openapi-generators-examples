import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ListDescriptionSchema = v.partial(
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
)

export type ListDescription = v.InferOutput<typeof ListDescriptionSchema>

export const ColorBasicSchema = v.object({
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
})

export type ColorBasic = v.InferOutput<typeof ColorBasicSchema>

export const ColorDescriptionSchema = v.pipe(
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
)

export type ColorDescription = v.InferOutput<typeof ColorDescriptionSchema>

export const ColorExtensionSchema = v.object({
  requestedHex: v.pipe(v.string(), v.description('The hex value that was requested by the user')),
  distance: v.pipe(
    v.number(),
    v.description(
      'The distance between the requested hex value and the closest color (0 = exact match)',
    ),
  ),
  description: v.optional(ColorDescriptionSchema),
})

export type ColorExtension = v.InferOutput<typeof ColorExtensionSchema>

export const ColorSchema = v.intersect([ColorBasicSchema, ColorExtensionSchema])

export type Color = v.InferOutput<typeof ColorSchema>

export const PossibleListsSchema = v.pipe(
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
)

export type PossibleLists = v.InferOutput<typeof PossibleListsSchema>

export const SocketColorResponseSchema = v.partial(
  v.object({
    paletteTitle: v.string(),
    list: PossibleListsSchema,
    colors: v.array(ColorBasicSchema),
  }),
)

export type SocketColorResponse = v.InferOutput<typeof SocketColorResponseSchema>

export const ErrorSchema = v.pipe(
  v.partial(v.object({ error: v.partial(v.object({ status: v.number(), message: v.string() })) })),
  v.metadata({ examples: [{ error: { status: 404, message: 'Not Found' } }] }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const getHandler = defineHandler({
  response: v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['Color Name API'] })),
      version: v.pipe(v.string(), v.metadata({ examples: ['v1'] })),
      description: v.pipe(
        v.string(),
        v.metadata({ examples: ['API for getting human-friendly names for hex colors'] }),
      ),
      endpoints: v.partial(
        v.object({
          colors: v.pipe(v.string(), v.metadata({ examples: ['/v1/?values=ff0000,00ff00'] })),
          colorsByPath: v.pipe(v.string(), v.metadata({ examples: ['/v1/ff0000,00ff00'] })),
          names: v.pipe(v.string(), v.metadata({ examples: ['/v1/names/:query'] })),
          lists: v.pipe(v.string(), v.metadata({ examples: ['/v1/lists/'] })),
          swatch: v.pipe(
            v.string(),
            v.metadata({ examples: ['/v1/swatch/?color=ff0000&name=Red'] }),
          ),
          docs: v.pipe(v.string(), v.metadata({ examples: ['/v1/docs/'] })),
          health: v.pipe(v.string(), v.metadata({ examples: ['/health'] })),
        }),
      ),
      documentation: v.pipe(v.string(), v.metadata({ examples: ['/openapi.yaml'] })),
      source: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://github.com/meodai/color-name-api'] }),
      ),
    }),
  ),
})

export const getHealthHandler = defineHandler({
  response: v.partial(
    v.object({
      status: v.pipe(v.literal('ok'), v.metadata({ examples: ['ok'] })),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-12-08T10:30:00.000Z'] }),
      ),
    }),
  ),
})

export const getV1DocsIndexHandler = defineHandler({})

export const getV1IndexHandler = defineHandler({
  query: v.partial(
    v.object({
      list: PossibleListsSchema,
      values: v.string(),
      noduplicates: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      goodnamesonly: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      description: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-referrer': v.string() })),
  response: v.partial(
    v.object({
      colors: v.array(ColorSchema),
      paletteTitle: v.pipe(
        v.string(),
        v.description(
          'A creatively generated name for the color palette when multiple colors are requested',
        ),
      ),
    }),
  ),
})

export const getV1NamesIndexHandler = defineHandler({
  query: v.partial(
    v.object({ name: v.pipe(v.string(), v.minCodePoints(3)), list: PossibleListsSchema }),
  ),
  response: v.partial(
    v.object({
      colors: v.pipe(
        v.array(ColorBasicSchema),
        v.description('Array of colors matching the search term'),
      ),
    }),
  ),
})

export const getV1ListsIndexHandler = defineHandler({
  query: v.partial(v.object({ list: PossibleListsSchema })),
  response: v.union([
    v.partial(
      v.object({
        availableColorNameLists: v.pipe(
          v.array(v.string()),
          v.description('Array of all available list keys'),
        ),
        listDescriptions: v.pipe(
          v.partial(v.object({ default: ListDescriptionSchema, bestOf: ListDescriptionSchema })),
          v.description('Object containing descriptions for each list'),
        ),
      }),
    ),
    ListDescriptionSchema,
  ]),
})

export const getV1SwatchIndexHandler = defineHandler({
  query: v.object({
    color: v.pipe(v.string(), v.regex(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)),
    name: v.optional(v.string()),
  }),
})
