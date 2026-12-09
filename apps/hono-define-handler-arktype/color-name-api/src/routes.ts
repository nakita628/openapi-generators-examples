import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ListDescriptionSchema = type({
  'title?': type('string').describe('The title of the color name list'),
  'description?': type('string').describe('A description of the color name list'),
  'url?': type('string').describe('API endpoint to get the colors of the list'),
  'source?': type('string').describe('URL to the source of the color name list'),
  'key?': type('string').describe('Reference key of the color name list in the API'),
  'license?': type('string').describe('License of the given color name list'),
  'colorCount?': type('number.integer').describe('Amount of colors in the list'),
})

export type ListDescription = typeof ListDescriptionSchema.infer

export const ColorBasicSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the closest color relative to the hex value provided'),
  hex: type('string')
    .and(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)
    .describe('Hex value of the color (can differ from the requested hex value)'),
  rgb: type({
    r: 'number.integer >= 0 & number.integer <= 255',
    g: 'number.integer >= 0 & number.integer <= 255',
    b: 'number.integer >= 0 & number.integer <= 255',
  }).describe('RGB values'),
  hsl: type({
    h: 'number >= 0 & number <= 360',
    s: 'number >= 0 & number <= 100',
    l: 'number >= 0 & number <= 100',
  }).describe(
    'HSL values. Saturation and lightness are percentages on a 0-100 scale (e.g., 50% as `50`).',
  ),
  lab: type({
    l: 'number >= 0 & number <= 100',
    a: 'number >= -128 & number <= 127',
    b: 'number >= -128 & number <= 127',
  }).describe('LAB values'),
  luminance: type('number >= 0').describe('Luminance value'),
  luminanceWCAG: type('number >= 0').describe('Luminance value according to WCAG'),
  'bestContrast?': type("'black' | 'white'").describe(
    "The best contrasting color ('black' or 'white') for text on this color",
  ),
  'tagline?': type('string').describe(
    'A one-line description of the color name. Only on colors from the `default`, `bestOf`\nand `short` lists, and only for names that have one. The same taglines are shown on names.color.pizza.\n',
  ),
  swatchImg: type({
    svgNamed: type('string.url').describe('URL to SVG representation of the color with the name'),
    svg: type('string.url').describe('URL to SVG representation of the color without the name'),
  }).describe('SVG representation of the color'),
})

export type ColorBasic = typeof ColorBasicSchema.infer

export const ColorDescriptionSchema = type({
  nouns: type('string[]').describe('Color names, best fit first'),
  adjectives: type('string[]').describe('Adjectives, the best fit first; the rest are not ranked'),
  meanings: type('string[]').describe('Symbolic associations'),
  effects: type('string[]').describe('Perceptual or behavioral effects'),
  usage: type('string[]').describe('Contexts, industries and themes the color fits'),
  temperature: type({
    value: type('number').describe('Temperature in Kelvin'),
    descriptive: 'string[]',
  }).describe('The closest correlated color temperature'),
}).describe(
  'Words describing the requested color (`requestedHex`, not the matched name), from\n[color-description](https://github.com/words/color-description). Only added when\n`description=true`. The dataset is English, and its meanings, effects and usage\nare subjective and written from a western perspective.\n',
)

export type ColorDescription = typeof ColorDescriptionSchema.infer

export const ColorExtensionSchema = type({
  requestedHex: type('string').describe('The hex value that was requested by the user'),
  distance: type('number').describe(
    'The distance between the requested hex value and the closest color (0 = exact match)',
  ),
  'description?': ColorDescriptionSchema,
})

export type ColorExtension = typeof ColorExtensionSchema.infer

export const ColorSchema = type(ColorBasicSchema).and(ColorExtensionSchema)

export type Color = typeof ColorSchema.infer

export const PossibleListsSchema = type
  .enumerated(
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
  )
  .describe('Predefined color lists. Names are case-sensitive.')

export type PossibleLists = typeof PossibleListsSchema.infer

export const SocketColorResponseSchema = type({
  'paletteTitle?': 'string',
  'list?': PossibleListsSchema,
  'colors?': type(ColorBasicSchema).array(),
})

export type SocketColorResponse = typeof SocketColorResponseSchema.infer

export const ErrorSchema = type({ 'error?': type({ 'status?': 'number', 'message?': 'string' }) })

export type Error = typeof ErrorSchema.infer

export const getHandler = defineHandler({
  response: {
    '~standard': type({
      'name?': 'string',
      'version?': 'string',
      'description?': 'string',
      'endpoints?': type({
        'colors?': 'string',
        'colorsByPath?': 'string',
        'names?': 'string',
        'lists?': 'string',
        'swatch?': 'string',
        'docs?': 'string',
        'health?': 'string',
      }),
      'documentation?': 'string',
      'source?': 'string',
    })['~standard'],
  },
})

export const getHealthHandler = defineHandler({
  response: {
    '~standard': type({
      'status?': "'ok'",
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getV1DocsIndexHandler = defineHandler({})

export const getV1IndexHandler = defineHandler({
  query: {
    '~standard': type({
      'list?': PossibleListsSchema,
      'values?': 'string',
      'noduplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'goodnamesonly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'description?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-referrer?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'colors?': type(ColorSchema).array(),
      'paletteTitle?': type('string').describe(
        'A creatively generated name for the color palette when multiple colors are requested',
      ),
    })['~standard'],
  },
})

export const getV1NamesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
      ),
      'list?': PossibleListsSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      'colors?': type(ColorBasicSchema)
        .array()
        .describe('Array of colors matching the search term'),
    })['~standard'],
  },
})

export const getV1ListsIndexHandler = defineHandler({
  query: { '~standard': type({ 'list?': PossibleListsSchema })['~standard'] },
  response: {
    '~standard': type(
      type({
        'availableColorNameLists?': type('string[]').describe('Array of all available list keys'),
        'listDescriptions?': type({
          'default?': ListDescriptionSchema,
          'bestOf?': ListDescriptionSchema,
        }).describe('Object containing descriptions for each list'),
      }),
    ).or(ListDescriptionSchema)['~standard'],
  },
})

export const getV1SwatchIndexHandler = defineHandler({
  query: {
    '~standard': type({
      color: type('string').and(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/),
      'name?': 'string',
    })['~standard'],
  },
})
