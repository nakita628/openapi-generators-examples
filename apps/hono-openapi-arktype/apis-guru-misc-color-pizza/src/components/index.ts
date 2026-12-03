import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ColorSchema = type({
  'distance?': 'number',
  'hex?': 'string',
  'hsl?': type({ 'h?': 'number', 'l?': 'number', 's?': 'number' }),
  'lab?': type({ 'a?': 'number', 'b?': 'number', 'l?': 'number' }),
  'luminance?': 'number',
  'luminanceWCAG?': 'number',
  'name?': 'string',
  'requestedHex?': 'string',
  'rgb?': type({ 'b?': 'number.integer', 'g?': 'number.integer', 'r?': 'number.integer' }),
  'svg?': 'string',
  'svgNamed?': 'string',
  'swatchImg?': type({}),
}).configure({ ref: 'color' })

export type Color = typeof ColorSchema.infer

export const ColorBaseSchema = type({
  'hex?': 'string',
  'hsl?': type({ 'h?': 'number', 'l?': 'number', 's?': 'number' }),
  'lab?': type({ 'a?': 'number', 'b?': 'number', 'l?': 'number' }),
  'luminance?': 'number',
  'luminanceWCAG?': 'number',
  'name?': 'string',
  'rgb?': type({ 'b?': 'number.integer', 'g?': 'number.integer', 'r?': 'number.integer' }),
  'swatchImg?': type({ 'svg?': 'string', 'svgNamed?': 'string' }),
}).configure({ ref: 'colorBase' })

export type ColorBase = typeof ColorBaseSchema.infer

export const ErrorSchema = type({ 'message?': 'string', 'status?': 'string' }).configure({
  ref: 'error',
})

export type Error = typeof ErrorSchema.infer

export const ListDescriptionSchema = type({
  'colorCount?': 'number.integer',
  'description?': 'string',
  'key?': 'string',
  'license?': 'string',
  'source?': 'string',
  'title?': 'string',
  'url?': 'string',
}).configure({ ref: 'listDescription' })

export type ListDescription = typeof ListDescriptionSchema.infer

export const PossibleListsSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'possibleLists' })

export type PossibleLists = typeof PossibleListsSchema.infer
