import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ListDescriptionSchema = type({
  'title?': type('string').describe('The title of the color name list'),
  'description?': type('string').describe('A description of the color name list'),
  'url?': type('string').describe('API endpoint to get the colors of the list'),
  'source?': type('string').describe('URL to the source of the color name list'),
  'key?': type('string').describe('Reference key of the color name list in the API'),
  'license?': type('string').describe('License of the given color name list'),
  'colorCount?': type('number.integer').describe('Amount of colors in the list'),
}).configure({ ref: 'listDescription' })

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
}).configure({ ref: 'colorBasic' })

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
})
  .describe(
    'Words describing the requested color (`requestedHex`, not the matched name), from\n[color-description](https://github.com/words/color-description). Only added when\n`description=true`. The dataset is English, and its meanings, effects and usage\nare subjective and written from a western perspective.\n',
  )
  .configure({ ref: 'colorDescription' })

export type ColorDescription = typeof ColorDescriptionSchema.infer

export const ColorExtensionSchema = type({
  requestedHex: type('string').describe('The hex value that was requested by the user'),
  distance: type('number').describe(
    'The distance between the requested hex value and the closest color (0 = exact match)',
  ),
  'description?': ColorDescriptionSchema,
}).configure({ ref: 'colorExtension' })

export type ColorExtension = typeof ColorExtensionSchema.infer

export const ColorSchema = type(ColorBasicSchema)
  .and(ColorExtensionSchema)
  .configure({ ref: 'color' })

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
  .configure({ ref: 'possibleLists' })

export type PossibleLists = typeof PossibleListsSchema.infer

export const SocketColorResponseSchema = type({
  'paletteTitle?': 'string',
  'list?': PossibleListsSchema,
  'colors?': type(ColorBasicSchema).array(),
}).configure({ ref: 'socketColorResponse' })

export type SocketColorResponse = typeof SocketColorResponseSchema.infer

export const ErrorSchema = type({
  'error?': type({ 'status?': 'number', 'message?': 'string' }),
}).configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer
