import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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
})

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
})

export type ColorBase = Schema.Schema.Type<typeof ColorBaseSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ListDescriptionSchema = Schema.Struct({
  colorCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  license: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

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
])

export type PossibleLists = Schema.Schema.Type<typeof PossibleListsSchema>

export const getHandler = defineHandler({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      colors: Schema.optionalKey(Schema.Array(ColorSchema)),
      paletteTitle: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getListsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      listDescriptions: Schema.optionalKey(
        Schema.Struct({
          basic: Schema.optionalKey(ListDescriptionSchema),
          bestOf: Schema.optionalKey(ListDescriptionSchema),
          chineseTraditional: Schema.optionalKey(ListDescriptionSchema),
          default: Schema.optionalKey(ListDescriptionSchema),
          french: Schema.optionalKey(ListDescriptionSchema),
          html: Schema.optionalKey(ListDescriptionSchema),
          japaneseTraditional: Schema.optionalKey(ListDescriptionSchema),
          leCorbusier: Schema.optionalKey(ListDescriptionSchema),
          nbsIscc: Schema.optionalKey(ListDescriptionSchema),
          ntc: Schema.optionalKey(ListDescriptionSchema),
          osxcrayons: Schema.optionalKey(ListDescriptionSchema),
          ral: Schema.optionalKey(ListDescriptionSchema),
          ridgway: Schema.optionalKey(ListDescriptionSchema),
          risograph: Schema.optionalKey(ListDescriptionSchema),
          sanzoWadaI: Schema.optionalKey(ListDescriptionSchema),
          thesaurus: Schema.optionalKey(ListDescriptionSchema),
          werner: Schema.optionalKey(ListDescriptionSchema),
          wikipedia: Schema.optionalKey(ListDescriptionSchema),
          windows: Schema.optionalKey(ListDescriptionSchema),
          x11: Schema.optionalKey(ListDescriptionSchema),
          xkcd: Schema.optionalKey(ListDescriptionSchema),
        }),
      ),
      localAvailableColorNameLists: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
})

export const getNamesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, list: Schema.optionalKey(PossibleListsSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      colors: Schema.optionalKey(Schema.Array(ColorSchema)),
      paletteTitle: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSwatchIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ color: Schema.String, name: Schema.optionalKey(Schema.String) }),
  ),
})
