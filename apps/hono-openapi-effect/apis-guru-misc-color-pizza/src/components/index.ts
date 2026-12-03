import { Schema } from 'effect'

export const ColorSchema = Schema.Struct({
  distance: Schema.optionalKey(Schema.Number),
  hex: Schema.optionalKey(Schema.String),
  hsl: Schema.optionalKey(
    Schema.Struct({
      h: Schema.optionalKey(Schema.Number),
      l: Schema.optionalKey(Schema.Number),
      s: Schema.optionalKey(Schema.Number),
    }),
  ),
  lab: Schema.optionalKey(
    Schema.Struct({
      a: Schema.optionalKey(Schema.Number),
      b: Schema.optionalKey(Schema.Number),
      l: Schema.optionalKey(Schema.Number),
    }),
  ),
  luminance: Schema.optionalKey(Schema.Number),
  luminanceWCAG: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  requestedHex: Schema.optionalKey(Schema.String),
  rgb: Schema.optionalKey(
    Schema.Struct({
      b: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      g: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      r: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  svg: Schema.optionalKey(Schema.String),
  svgNamed: Schema.optionalKey(Schema.String),
  swatchImg: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'color' })

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const ColorBaseSchema = Schema.Struct({
  hex: Schema.optionalKey(Schema.String),
  hsl: Schema.optionalKey(
    Schema.Struct({
      h: Schema.optionalKey(Schema.Number),
      l: Schema.optionalKey(Schema.Number),
      s: Schema.optionalKey(Schema.Number),
    }),
  ),
  lab: Schema.optionalKey(
    Schema.Struct({
      a: Schema.optionalKey(Schema.Number),
      b: Schema.optionalKey(Schema.Number),
      l: Schema.optionalKey(Schema.Number),
    }),
  ),
  luminance: Schema.optionalKey(Schema.Number),
  luminanceWCAG: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  rgb: Schema.optionalKey(
    Schema.Struct({
      b: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      g: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      r: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  swatchImg: Schema.optionalKey(
    Schema.Struct({
      svg: Schema.optionalKey(Schema.String),
      svgNamed: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'colorBase' })

export type ColorBase = Schema.Schema.Type<typeof ColorBaseSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ListDescriptionSchema = Schema.Struct({
  colorCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  license: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'listDescription' })

export type ListDescription = Schema.Schema.Type<typeof ListDescriptionSchema>

export const PossibleListsSchema = Schema.Literals([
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
]).annotate({ identifier: 'possibleLists' })

export type PossibleLists = Schema.Schema.Type<typeof PossibleListsSchema>
